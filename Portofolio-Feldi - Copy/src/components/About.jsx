import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'
import { HiCode, HiBriefcase, HiLightningBolt } from 'react-icons/hi'

const stats = [
    { icon: HiBriefcase, value: 1, suffix: '+', label: 'Years Experience' },
    { icon: HiCode, value: 5, suffix: '+', label: 'Projects Completed' },
    { icon: HiLightningBolt, value: 10, suffix: '+', label: 'Technologies' },
]

function CountUp({ end, duration = 2 }) {
    const [count, setCount] = useState(0)
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true })

    useEffect(() => {
        if (isInView) {
            let startTime
            const animate = (currentTime) => {
                if (!startTime) startTime = currentTime
                const progress = Math.min((currentTime - startTime) / (duration * 1000), 1)
                setCount(Math.floor(progress * end))
                if (progress < 1) {
                    requestAnimationFrame(animate)
                }
            }
            requestAnimationFrame(animate)
        }
    }, [isInView, end, duration])

    return <span ref={ref}>{count}</span>
}

function About() {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: "-100px" })

    return (
        <section id="about" className="py-20 lg:py-32 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto" ref={ref}>
                {/* Section Title */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="section-title mb-4">About Me</h2>
                    <p className="section-subtitle">
                        Get to know more about who I am and what I do
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Profile Image */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="relative mx-auto lg:mx-0"
                    >
                        <div className="relative w-64 h-64 sm:w-80 sm:h-80">
                            {/* Glow Background */}
                            <div className="absolute inset-0 bg-gradient-to-br from-neon-purple to-neon-blue rounded-2xl blur-xl opacity-50" />

                            {/* Image Container */}
                            <div className="relative w-full h-full rounded-2xl neon-border overflow-hidden bg-bg-secondary">
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="text-6xl sm:text-8xl font-heading font-bold bg-gradient-to-br from-neon-purple to-neon-blue bg-clip-text text-transparent">
                                        F
                                    </div>
                                </div>
                                {/* Placeholder - Replace with actual photo */}
                                {/* <img src="/path-to-your-photo.jpg" alt="Feldi" className="w-full h-full object-cover" /> */}
                            </div>

                            {/* Decorative Elements */}
                            <motion.div
                                className="absolute -top-4 -right-4 w-8 h-8 bg-neon-cyan rounded-full"
                                animate={{ scale: [1, 1.2, 1] }}
                                transition={{ duration: 2, repeat: Infinity }}
                            />
                            <motion.div
                                className="absolute -bottom-4 -left-4 w-6 h-6 bg-neon-purple rounded-full"
                                animate={{ scale: [1, 1.3, 1] }}
                                transition={{ duration: 2.5, repeat: Infinity }}
                            />
                        </div>
                    </motion.div>

                    {/* Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="space-y-6"
                    >
                        <h3 className="text-2xl sm:text-3xl font-heading font-bold text-text-primary">
                            Passionate Front-end Developer
                        </h3>

                        <p className="text-text-secondary leading-relaxed">
                            Saya adalah seorang Front-end Developer yang memiliki passion dalam menciptakan
                            pengalaman web yang indah dan interaktif. Dengan fokus pada detail dan performa,
                            saya berkomitmen untuk membangun produk digital yang tidak hanya terlihat menarik,
                            tetapi juga memberikan user experience yang luar biasa.
                        </p>

                        <p className="text-text-secondary leading-relaxed">
                            Saya percaya bahwa desain yang baik adalah desain yang tidak hanya estetis,
                            tetapi juga fungsional dan accessible untuk semua pengguna. Setiap proyek adalah
                            kesempatan untuk belajar dan berkembang sebagai developer.
                        </p>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-4 pt-6">
                            {stats.map((stat, index) => (
                                <motion.div
                                    key={stat.label}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                                    transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                                    className="glass-card p-4 text-center"
                                >
                                    <stat.icon className="w-6 h-6 text-neon-purple mx-auto mb-2" />
                                    <div className="text-2xl sm:text-3xl font-heading font-bold text-text-primary">
                                        <CountUp end={stat.value} />
                                        {stat.suffix}
                                    </div>
                                    <div className="text-xs sm:text-sm text-text-secondary mt-1">
                                        {stat.label}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}

export default About
