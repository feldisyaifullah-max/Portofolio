import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { HiBriefcase, HiAcademicCap } from 'react-icons/hi'

const experiences = [
    {
        type: 'work',
        title: 'Freelance Front-end Developer',
        company: 'Self-Employed',
        period: '2026 - Present',
        description: 'Membangun website dan aplikasi web untuk berbagai klien dengan fokus pada UI/UX yang modern dan responsive.',
    },
    {
        type: 'work',
        title: 'Front-end Developer Intern',
        company: 'Tech Company',
        period: '2025 - 2026',
        description: 'Berkontribusi dalam pengembangan fitur-fitur baru menggunakan React dan Tailwind CSS.',
    },
]

function TimelineCard({ item, index, isLeft }) {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: "-50px" })

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="glass-card-hover p-6"
        >
            <div className="flex items-start gap-4">
                <div className={`p-3 rounded-xl ${item.type === 'work' ? 'bg-neon-purple/20' : 'bg-neon-blue/20'}`}>
                    {item.type === 'work' ? (
                        <HiBriefcase className="w-6 h-6 text-neon-purple" />
                    ) : (
                        <HiAcademicCap className="w-6 h-6 text-neon-blue" />
                    )}
                </div>
                <div className="flex-1">
                    <span className={`text-sm font-mono ${item.type === 'work' ? 'text-neon-purple' : 'text-neon-blue'}`}>
                        {item.period}
                    </span>
                    <h4 className="text-lg font-heading font-semibold text-text-primary mt-1">
                        {item.title}
                    </h4>
                    <p className="text-text-secondary text-sm mt-1">{item.company}</p>
                    <p className="text-text-secondary text-sm mt-3 leading-relaxed">
                        {item.description}
                    </p>
                </div>
            </div>
        </motion.div>
    )
}

function Experience() {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: "-100px" })

    return (
        <section id="experience" className="py-20 lg:py-32 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto" ref={ref}>
                {/* Section Title */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="section-title mb-4">Experience</h2>
                    <p className="section-subtitle">
                        My journey in the tech world
                    </p>
                </motion.div>

                {/* Timeline */}
                <div className="max-w-3xl mx-auto">
                    <motion.h3
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.5 }}
                        className="text-xl font-heading font-semibold text-neon-purple flex items-center gap-2 mb-6"
                    >
                        <HiBriefcase className="w-5 h-5" />
                        Work Experience
                    </motion.h3>

                    {/* Timeline Line */}
                    <div className="relative pl-4 border-l-2 border-neon-purple/30 space-y-6">
                        {experiences.map((item, index) => (
                            <div key={index} className="relative">
                                <div className="absolute -left-[1.35rem] top-8 w-3 h-3 rounded-full bg-neon-purple shadow-neon" />
                                <TimelineCard item={item} index={index} isLeft={true} />
                            </div>
                        ))}
                    </div>
                </div>            </div>
        </section>
    )
}

export default Experience
