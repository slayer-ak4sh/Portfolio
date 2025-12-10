'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaGithub, FaExternalLinkAlt, FaReact, FaNodeJs, FaPython, FaCode, FaServer, FaMobile, FaDatabase } from 'react-icons/fa'
import { SiNextdotjs, SiMongodb, SiTailwindcss, SiTypescript } from 'react-icons/si'

const projects = [
  {
    id: 1,
    title: 'ChainBattle - On-Chain NFT Battle Game',
    description: 'Ethereum-based DApp for NFT card battles, processing 500+ simulated fights with zero tampering via smart contracts. Developed ERC-721 Solidity contracts for minting/trading cards, deployed on Sepolia testnet.',
    image: '/img/img-mock.png',
    technologies: [
      { name: 'Solidity', icon: <FaCode />, color: 'text-purple-400' },
      { name: 'Ethereum', icon: <FaCode />, color: 'text-blue-400' },
      { name: 'Web3.js', icon: <SiNextdotjs />, color: 'text-yellow-400' },
      { name: 'React', icon: <FaReact />, color: 'text-cyan-400' }
    ],
    github: 'https://github.com/slayer-ak4sh/ChainBattle',
    live: 'https://chain-battle.vercel.app/',
    featured: true
  },
  {
    id: 2,
    title: 'Personal Cloud Storage',
    description: 'Cloud storage platform managing 5TB+ data with Docker and Kubernetes. Architected scalable platform supporting 1,000+ users and 10,000+ file operations daily with JWT authentication.',
    image: '/img/img-mock.png',
    technologies: [
      { name: 'Java', icon: <FaCode />, color: 'text-red-400' },
      { name: 'Docker', icon: <FaServer />, color: 'text-blue-400' },
      { name: 'Kubernetes', icon: <FaServer />, color: 'text-green-400' },
      { name: 'JWT', icon: <FaCode />, color: 'text-purple-400' }
    ],
    github: 'https://github.com/slayer-ak4sh/Personal-Cloud-Storage',
    live: 'https://github.com/slayer-ak4sh/Personal-Cloud-Storage',
    featured: true
  },

  {
    id: 3,
    title: 'Raahi - Travel Companion',
    description: 'Smart travel planning application with route optimization, local recommendations, and real-time updates for seamless journey management.',
    image: '/img/img-mock.png',
    technologies: [
      { name: 'React', icon: <FaReact />, color: 'text-blue-400' },
      { name: 'Node.js', icon: <FaNodeJs />, color: 'text-green-400' },
      { name: 'MongoDB', icon: <SiMongodb />, color: 'text-green-400' }
    ],
    github: 'https://github.com/slayer-ak4sh/Raahi',
    live: 'https://github.com/slayer-ak4sh/Raahi',
    featured: false
  },
  {
    id: 4,
    title: 'Talksy - Realtime Chat',
    description: 'Real-time messaging application with instant communication, group chats, file sharing, and modern UI for seamless conversations.',
    image: '/img/img-mock.png',
    technologies: [
      { name: 'React', icon: <FaReact />, color: 'text-blue-400' },
      { name: 'Socket.io', icon: <FaServer />, color: 'text-purple-400' },
      { name: 'Node.js', icon: <FaNodeJs />, color: 'text-green-400' }
    ],
    github: 'https://github.com/slayer-ak4sh/Talksy-realtime-chat',
    live: 'https://github.com/slayer-ak4sh/Talksy-realtime-chat',
    featured: false
  },
  {
    id: 5,
    title: 'Quizzanga - Quiz Platform',
    description: 'Interactive quiz platform with multiple categories, real-time scoring, leaderboards, and engaging user experience for learning.',
    image: '/img/img-mock.png',
    technologies: [
      { name: 'JavaScript', icon: <FaCode />, color: 'text-yellow-400' },
      { name: 'HTML/CSS', icon: <FaCode />, color: 'text-orange-400' },
      { name: 'API', icon: <FaServer />, color: 'text-blue-400' }
    ],
    github: 'https://github.com/slayer-ak4sh/Quizzanga',
    live: 'https://github.com/slayer-ak4sh/Quizzanga',
    featured: false
  }
]

export default function Projects() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const featuredProjects = projects.filter(project => project.featured)
  const otherProjects = projects.filter(project => !project.featured)

  return (
    <section ref={ref} className="py-20 bg-black relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            A showcase of my recent work and personal projects
          </p>
        </motion.div>

        {/* Featured Projects */}
        <div className="mb-20">
          <div className="grid lg:grid-cols-1 gap-12">
            {featuredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className={`grid lg:grid-cols-2 gap-8 items-center ${
                  index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
                }`}
              >
                <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="relative group overflow-hidden rounded-2xl"
                  >
                    <div className="aspect-video bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl flex items-center justify-center">
                      <div className="text-6xl text-gray-600">
                        <FaReact className="animate-spin-slow" />
                      </div>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                      <div className="flex space-x-4">
                        <motion.a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.1 }}
                          className="bg-white/20 backdrop-blur-sm p-3 rounded-full text-white hover:bg-white/30 transition-colors"
                        >
                          <FaGithub className="text-xl" />
                        </motion.a>
                        <motion.a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.1 }}
                          className="bg-white/20 backdrop-blur-sm p-3 rounded-full text-white hover:bg-white/30 transition-colors"
                        >
                          <FaExternalLinkAlt className="text-xl" />
                        </motion.a>
                      </div>
                    </div>
                  </motion.div>
                </div>

                <div className={index % 2 === 1 ? 'lg:col-start-1' : ''}>
                  <h3 className="text-3xl font-bold mb-4 text-white">{project.title}</h3>
                  <p className="text-gray-400 mb-6 leading-relaxed">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-3 mb-6">
                    {project.technologies.map((tech, techIndex) => (
                      <motion.div
                        key={tech.name}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={inView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ duration: 0.3, delay: 0.5 + techIndex * 0.1 }}
                        className="flex items-center space-x-2 bg-gray-800/50 backdrop-blur-sm px-3 py-2 rounded-full border border-gray-700"
                      >
                        <span className={tech.color}>{tech.icon}</span>
                        <span className="text-gray-300 text-sm">{tech.name}</span>
                      </motion.div>
                    ))}
                  </div>

                  <div className="flex space-x-4">
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      className="flex items-center space-x-2 bg-gray-800 hover:bg-gray-700 px-6 py-3 rounded-lg transition-colors"
                    >
                      <FaGithub />
                      <span className="text-white">Code</span>
                    </motion.a>
                    <motion.a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg transition-colors"
                    >
                      <FaExternalLinkAlt />
                      <span className="text-white">Live Demo</span>
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Other Projects */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <h3 className="text-3xl font-bold text-center mb-12 text-white">Other Projects</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {otherProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-gray-900/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-800 hover:border-blue-500/50 transition-all duration-300 group"
              >
                <div className="aspect-video bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                  <div className="text-4xl text-gray-600">
                    <FaReact className="group-hover:animate-spin-slow transition-all duration-300" />
                  </div>
                </div>
                
                <div className="p-6">
                  <h4 className="text-xl font-semibold mb-3 text-white">{project.title}</h4>
                  <p className="text-gray-400 text-sm mb-4 leading-relaxed">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech.name}
                        className="flex items-center space-x-1 bg-gray-800 px-2 py-1 rounded text-xs"
                      >
                        <span className={tech.color}>{tech.icon}</span>
                        <span className="text-gray-300">{tech.name}</span>
                      </span>
                    ))}
                  </div>

                  <div className="flex space-x-3">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-1 text-gray-400 hover:text-white transition-colors"
                    >
                      <FaGithub />
                      <span className="text-sm">Code</span>
                    </a>
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-1 text-gray-400 hover:text-blue-400 transition-colors"
                    >
                      <FaExternalLinkAlt />
                      <span className="text-sm">Live</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}