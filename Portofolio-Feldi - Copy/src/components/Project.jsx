import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { HiExternalLink, HiCode, HiLightBulb, HiCheckCircle } from 'react-icons/hi'
import { SiReact, SiTailwindcss, SiJavascript, SiFramer } from 'react-icons/si'

const project = {
    title: 'Portfolio Website',
    description: 'Website portofolio personal dengan desain modern dan futuristik. Menggunakan tema Neon Dark Glassmorphism untuk menciptakan kesan yang premium dan profesional.',
    longDescription: 'Proyek ini adalah hasil dari passion saya dalam web development. Setiap detail didesain dengan cermat untuk memberikan user experience yang optimal, dari animasi halus hingga responsive design yang sempurna di semua device.',
    image: null, // Placeholder for project screenshot
    technologies: [
        { name: 'React', icon: SiReact },
        { name: 'Tailwind CSS', icon: SiTailwindcss },
        { name: 'JavaScript', icon: SiJavascript },
        { name: 'Framer Motion', icon: SiFramer },
    ],
    liveUrl: '#',
    codeUrl: '#',
    challenges: [
        {
            icon: HiLightBulb,
            title: 'The Challenge',
            description: 'Membuat desain yang unik dan tidak generik, dengan efek visual yang menarik tanpa mengorbankan performa.',
        },
        {
            icon: HiCode,
            title: 'The Solution',
            description: 'Implementasi CSS custom dengan glassmorphism, gradient animations, dan optimized Framer Motion untuk animasi yang smooth.',
        },
        {
            icon: HiCheckCircle,
            title: 'The Result',
            description: 'Website portofolio yang modern, responsif, dan memberikan first impression yang kuat kepada pengunjung.',
        },
    ],
}

function Project() {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: "-100px" })

    return (
        <section id="project" className="py-20 lg:py-32 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto" ref={ref}>
                {/* Section Title */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="section-title mb-4">Featured Project</h2>
                    <p className="section-subtitle">
                        A showcase of my best work and the story behind it
                    </p>
                </motion.div>

                {/* Main Project Card */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="glass-card-hover overflow-hidden"
                >
                    <div className="grid lg:grid-cols-2 gap-0">
                        {/* Project Image/Preview */}
                        <div className="relative aspect-video lg:aspect-auto bg-bg-tertiary">
                            <div className="absolute inset-0 bg-gradient-to-br from-neon-purple/20 to-neon-blue/20" />

                            {/* Placeholder Browser Mockup */}
                            <div className="absolute inset-4 sm:inset-8 rounded-lg bg-bg-secondary border border-neon-purple/20 overflow-hidden">
                                {/* Browser Header */}
                                <div className="flex items-center gap-2 px-4 py-3 bg-bg-primary/50 border-b border-neon-purple/10">
                                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                                    <div className="flex-1 mx-4">
                                        <div className="h-6 bg-bg-tertiary rounded-md flex items-center justify-center">
                                            <span className="text-xs text-text-secondary font-mono">localhost:5173</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Browser Content */}
                                <div className="p-4 space-y-3">
                                    <div className="h-4 w-1/3 bg-neon-purple/20 rounded" />
                                    <div className="h-8 w-2/3 bg-gradient-to-r from-neon-purple/30 to-neon-blue/30 rounded" />
                                    <div className="h-3 w-full bg-bg-tertiary rounded" />
                                    <div className="h-3 w-4/5 bg-bg-tertiary rounded" />
                                    <div className="flex gap-2 mt-4">
                                        <div className="h-8 w-24 bg-neon-purple/30 rounded-lg" />
                                        <div className="h-8 w-24 bg-neon-blue/20 rounded-lg border border-neon-blue/30" />
                                    </div>
                                </div>
                            </div>

                            {/* Decorative Elements */}
                            <motion.div
                                className="absolute top-4 right-4 w-16 h-16 rounded-full bg-neon-cyan/20 blur-xl"
                                animate={{ scale: [1, 1.2, 1] }}
                                transition={{ duration: 3, repeat: Infinity }}
                            />
                        </div>

                        {/* Project Details */}
                        <div className="p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
                            <h3 className="text-2xl sm:text-3xl font-heading font-bold text-text-primary mb-4">
                                {project.title}
                            </h3>

                            <p className="text-text-secondary leading-relaxed mb-6">
                                {project.longDescription}
                            </p>

                            {/* Tech Stack */}
                            <div className="flex flex-wrap gap-3 mb-8">
                                {project.technologies.map((tech) => (
                                    <motion.div
                                        key={tech.name}
                                        className="flex items-center gap-2 px-3 py-2 rounded-lg bg-bg-tertiary/50 border border-neon-purple/10"
                                        whileHover={{ scale: 1.05, borderColor: 'rgba(191, 90, 242, 0.3)' }}
                                    >
                                        <tech.icon className="w-4 h-4 text-neon-purple" />
                                        <span className="text-sm text-text-secondary">{tech.name}</span>
                                    </motion.div>
                                ))}
                            </div>

                            {/* Action Buttons */}
                            <div className="flex flex-wrap gap-4">
                                <motion.a
                                    href={project.liveUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="neon-button flex items-center gap-2"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <HiExternalLink className="w-5 h-5" />
                                    Live Demo
                                </motion.a>
                                <motion.a
                                    href={project.codeUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="neon-button-outline flex items-center gap-2"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <HiCode className="w-5 h-5" />
                                    View Code
                                </motion.a>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Case Study Cards */}
                <div className="grid sm:grid-cols-3 gap-6 mt-12">
                    {project.challenges.map((item, index) => (
                        <motion.div
                            key={item.title}
                            initial={{ opacity: 0, y: 30 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                            className="glass-card-hover p-6"
                        >
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${index === 0 ? 'bg-neon-purple/20' :
                                index === 1 ? 'bg-neon-blue/20' : 'bg-neon-cyan/20'
                                }`}>
                                <item.icon className={`w-6 h-6 ${index === 0 ? 'text-neon-purple' :
                                    index === 1 ? 'text-neon-blue' : 'text-neon-cyan'
                                    }`} />
                            </div>
                            <h4 className="text-lg font-heading font-semibold text-text-primary mb-2">
                                {item.title}
                            </h4>
                            <p className="text-text-secondary text-sm leading-relaxed">
                                {item.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Project
