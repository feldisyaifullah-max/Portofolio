import { motion } from 'framer-motion'
import { HiArrowDown, HiSparkles } from 'react-icons/hi'

function Hero() {
    const handleScroll = (href) => {
        const element = document.querySelector(href)
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' })
        }
    }

    return (
        <section
            id="home"
            className="min-h-screen flex items-center justify-center relative px-4 sm:px-6 lg:px-8 pt-20"
        >
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center z-10">
                {/* Left Column: Text & Buttons */}
                <div className="text-left order-2 lg:order-1">
                    {/* Available Badge */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-neon-cyan/30 bg-neon-cyan/10 mb-8"
                    >
                        <HiSparkles className="text-neon-cyan animate-pulse" />
                        <span className="text-neon-cyan text-sm font-medium">Available for Work</span>
                        <HiSparkles className="text-neon-cyan animate-pulse" />
                    </motion.div>

                    {/* Greeting */}
                    <motion.p
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-text-secondary text-lg sm:text-xl mb-4 tracking-widest"
                    >
                        HELLO, I'M
                    </motion.p>

                    {/* Name */}
                    <motion.h1
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-5xl sm:text-7xl font-bold text-hero bg-gradient-to-r from-neon-purple via-neon-blue to-neon-cyan bg-clip-text text-transparent animate-gradient mb-6"
                    >
                        FELDI
                    </motion.h1>

                    {/* Description */}
                    <motion.p
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="text-text-secondary text-lg sm:text-xl max-w-lg mb-8 leading-relaxed"
                    >
                        Building beautiful digital experiences with modern web technologies.
                        Passionate about creating stunning, user-friendly interfaces.
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="flex flex-col sm:flex-row items-center gap-4"
                    >
                        <motion.button
                            onClick={() => handleScroll('#project')}
                            className="neon-button w-full sm:w-auto px-8"
                            whileHover={{
                                scale: 1.05,
                                boxShadow: "0 0 25px rgba(71, 37, 244, 0.8)",
                                filter: "brightness(1.2)"
                            }}
                            whileTap={{ scale: 0.95 }}
                        >
                            View Projects
                        </motion.button>
                        <motion.button
                            onClick={() => handleScroll('#contact')}
                            className="neon-button-outline w-full sm:w-auto px-8"
                            whileHover={{
                                scale: 1.05,
                                boxShadow: "0 0 20px rgba(71, 37, 244, 0.4)",
                                backgroundColor: "rgba(71, 37, 244, 0.2)"
                            }}
                            whileTap={{ scale: 0.95 }}
                        >
                            Contact Me
                        </motion.button>
                    </motion.div>
                </div>

                {/* Right Column: Profile Card */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="flex justify-center order-1 lg:order-2"
                >
                    <div className="relative group w-80 sm:w-96">
                        {/* Glow Effect */}
                        <div className="absolute -inset-1 bg-gradient-to-r from-neon-purple to-neon-cyan rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>

                        {/* Card Content */}
                        <div className="relative bg-black border border-neon-cyan/30 rounded-2xl p-6 flex flex-col items-center text-center">

                            {/* Photo Container */}
                            <div className="w-full h-80 bg-gray-900 rounded-xl mb-6 overflow-hidden relative border-2 border-neon-purple/50 group-hover:border-neon-cyan transition-colors duration-300">
                                <img
                                    src="/profile.jpg"
                                    alt="Feldi"
                                    className="w-full h-full object-cover"
                                />
                            </div>

                            {/* Role Label */}
                            <h2 className="text-2xl font-bold text-white mb-2 group-hover:text-neon-cyan transition-colors">
                                Front-End Developer Feldi
                            </h2>
                            <div className="h-1 w-20 bg-gradient-to-r from-neon-purple to-neon-cyan rounded-full mt-2"></div>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
            >
                <motion.button
                    onClick={() => handleScroll('#about')}
                    className="flex flex-col items-center text-text-secondary hover:text-neon-purple transition-colors"
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                >
                    <span className="text-sm mb-2">Scroll</span>
                    <HiArrowDown size={20} />
                </motion.button>
            </motion.div>

            {/* Floating Decorative Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <motion.div
                    className="absolute top-1/4 left-10 w-20 h-20 rounded-full bg-neon-purple/20 blur-xl"
                    animate={{ y: [0, -30, 0], x: [0, 10, 0] }}
                    transition={{ duration: 8, repeat: Infinity }}
                />
                <motion.div
                    className="absolute top-1/3 right-20 w-32 h-32 rounded-full bg-neon-blue/20 blur-xl"
                    animate={{ y: [0, 20, 0], x: [0, -15, 0] }}
                    transition={{ duration: 10, repeat: Infinity }}
                />
                <motion.div
                    className="absolute bottom-1/4 left-1/4 w-16 h-16 rounded-full bg-neon-cyan/20 blur-xl"
                    animate={{ y: [0, -20, 0] }}
                    transition={{ duration: 6, repeat: Infinity }}
                />
            </div>
        </section>
    )
}

export default Hero
