import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import {
    SiReact,
    SiNextdotjs,
    SiJavascript,
    SiTypescript,
    SiTailwindcss,
    SiHtml5,
    SiCss3,
    SiGithub,
    SiFramer,
    SiFigma
} from 'react-icons/si'

const skills = [
    { name: 'HTML5', icon: SiHtml5, color: '#E34F26', level: 95 },
    { name: 'CSS3', icon: SiCss3, color: '#1572B6', level: 90 },
    { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E', level: 90 },
    { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#06B6D4', level: 90 },
    { name: 'GitHub', icon: SiGithub, color: '#FFFFFF', level: 80 },
    { name: 'React', icon: SiReact, color: '#61DAFB', level: 85 },
]

function SkillCard({ skill, index }) {
    const [isHovered, setIsHovered] = useState(false)
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: "-50px" })

    // Calculate position for orbit effect
    const angle = (index / skills.length) * 2 * Math.PI
    const radius = 180
    const x = Math.cos(angle) * radius
    const y = Math.sin(angle) * radius

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, scale: 0 }}
            animate={isInView ? {
                opacity: 1,
                scale: 1,
                x: [0, x * 0.1, 0],
                y: [0, y * 0.1, 0],
            } : {}}
            transition={{
                duration: 0.5,
                delay: index * 0.1,
                x: { duration: 4, repeat: Infinity, ease: "easeInOut" },
                y: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: index * 0.2 },
            }}
            className="relative group"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <motion.div
                className="glass-card p-4 sm:p-6 flex flex-col items-center gap-3 cursor-pointer transition-all duration-300"
                whileHover={{
                    scale: 1.1,
                    boxShadow: `0 0 30px ${skill.color}40`,
                    borderColor: `${skill.color}60`,
                }}
            >
                <skill.icon
                    className="w-10 h-10 sm:w-12 sm:h-12 transition-all duration-300"
                    style={{
                        color: isHovered ? skill.color : '#A0A0B0',
                        filter: isHovered ? `drop-shadow(0 0 10px ${skill.color})` : 'none'
                    }}
                />
                <span className="text-sm font-medium text-text-secondary group-hover:text-text-primary transition-colors">
                    {skill.name}
                </span>

                {/* Proficiency Bar */}
                <div className="w-full h-1 bg-bg-tertiary rounded-full overflow-hidden">
                    <motion.div
                        className="h-full rounded-full"
                        style={{ backgroundColor: skill.color }}
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${skill.level}%` } : {}}
                        transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                    />
                </div>
            </motion.div>

            {/* Tooltip */}
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 10 }}
                className="absolute -bottom-12 left-1/2 -translate-x-1/2 bg-bg-secondary/90 backdrop-blur-sm px-3 py-1 rounded-lg text-sm text-text-primary border border-neon-purple/20 whitespace-nowrap pointer-events-none z-10"
            >
                {skill.level}% Proficiency
            </motion.div>
        </motion.div>
    )
}

function Skills() {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: "-100px" })

    return (
        <section id="skills" className="py-20 lg:py-32 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto" ref={ref}>
                {/* Section Title */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="section-title mb-4">My Tech Stack</h2>
                    <p className="section-subtitle">
                        Technologies I work with to bring ideas to life
                    </p>
                </motion.div>

                {/* Skills Hub */}
                <div className="relative">

                    {/* Skills Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
                        {skills.map((skill, index) => (
                            <SkillCard key={skill.name} skill={skill} index={index} />
                        ))}
                    </div>

                    {/* Connecting Lines (Desktop only) */}
                    <svg className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
                        <defs>
                            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" stopColor="#BF5AF2" stopOpacity="0.2" />
                                <stop offset="50%" stopColor="#5E5CE6" stopOpacity="0.3" />
                                <stop offset="100%" stopColor="#BF5AF2" stopOpacity="0.2" />
                            </linearGradient>
                        </defs>
                    </svg>
                </div>

                {/* Additional Info */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.8 }}
                    className="text-center mt-12"
                >
                    <p className="text-text-secondary">
                        ...and always learning new technologies! 🚀
                    </p>
                </motion.div>
            </div>
        </section>
    )
}

export default Skills
