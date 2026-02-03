import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { HiMail, HiLocationMarker, HiCheckCircle } from 'react-icons/hi'
import { FaGithub, FaLinkedin, FaTwitter, FaInstagram, FaWhatsapp } from 'react-icons/fa'

const socialLinks = [
    {
        name: 'GitHub',
        icon: FaGithub,
        url: 'https://github.com/feldi',
        color: '#FFFFFF',
        hoverBg: 'hover:bg-[#333]'
    },
    {
        name: 'LinkedIn',
        icon: FaLinkedin,
        url: 'https://linkedin.com/in/feldi',
        color: '#0A66C2',
        hoverBg: 'hover:bg-[#0A66C2]'
    },
    {
        name: 'Twitter',
        icon: FaTwitter,
        url: 'https://twitter.com/feldi',
        color: '#1DA1F2',
        hoverBg: 'hover:bg-[#1DA1F2]'
    },
    {
        name: 'Instagram',
        icon: FaInstagram,
        url: 'https://instagram.com/feldi',
        color: '#E4405F',
        hoverBg: 'hover:bg-gradient-to-r hover:from-[#833AB4] hover:via-[#FD1D1D] hover:to-[#F77737]'
    },
    {
        name: 'WhatsApp',
        icon: FaWhatsapp,
        url: 'https://wa.me/6281559517691?text=Halo%20saya%20tertarik%20jasa%20pembuatan%20website',
        color: '#25D366',
        hoverBg: 'hover:bg-[#25D366]'
    },
]

function Contact() {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: "-100px" })
    const [isSending, setIsSending] = useState(false)
    const [submitted, setSubmitted] = useState(false)

    const handleSubmit = (e) => {
        e.preventDefault()
        setIsSending(true)
        // Simulate sending
        setTimeout(() => {
            setIsSending(false)
            setSubmitted(true)
            // Reset after 5 seconds
            setTimeout(() => setSubmitted(false), 5000)
        }, 1500)
    }

    return (
        <section id="contact" className="py-20 lg:py-32 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto" ref={ref}>
                {/* Section Title */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="section-title mb-4">Let's Work Together</h2>
                    <p className="section-subtitle">
                        Have a project in mind? Let's create something amazing together!
                    </p>
                </motion.div>

                {/* Contact Container */}
                <div className="grid lg:grid-cols-2 gap-12 items-start">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="space-y-8"
                    >
                        <div className="glass-card p-6 sm:p-8">
                            <h3 className="text-xl font-heading font-semibold text-text-primary mb-6">
                                Contact Information
                            </h3>

                            <div className="space-y-6">
                                <a
                                    href="https://wa.me/6281559517691?text=Halo%20saya%20tertarik%20jasa%20pembuatan%20website"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-6 p-4 rounded-2xl bg-green-500/10 border border-green-500/20 text-text-secondary hover:text-green-500 transition-all group scale-105 origin-left"
                                >
                                    <div className="w-16 h-16 rounded-2xl bg-green-500/20 flex items-center justify-center group-hover:scale-110 transition-transform shadow-[0_0_15px_rgba(37,211,102,0.3)]">
                                        <FaWhatsapp className="w-8 h-8 text-green-500" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-green-500/60 font-medium">WhatsApp Me</p>
                                        <p className="text-xl font-bold text-text-primary group-hover:tracking-wide transition-all">+62 815-5951-7691</p>
                                    </div>
                                </a>

                                <a
                                    href="mailto:aspodairt@gmail.com"
                                    className="flex items-center gap-4 text-text-secondary hover:text-neon-purple transition-colors group"
                                >
                                    <div className="w-12 h-12 rounded-xl bg-neon-purple/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                                        <HiMail className="w-6 h-6 text-neon-purple" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-text-secondary/60">Mail Me</p>
                                        <p className="font-medium text-text-primary">aspodairt@gmail.com</p>
                                    </div>
                                </a>

                                <div className="flex items-center gap-4 text-text-secondary">
                                    <div className="w-12 h-12 rounded-xl bg-neon-blue/20 flex items-center justify-center">
                                        <HiLocationMarker className="w-6 h-6 text-neon-blue" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-text-secondary/60">Location</p>
                                        <p className="font-medium text-text-primary">Indonesia</p>
                                    </div>
                                </div>
                            </div>

                            {/* Social Links */}
                            <div className="mt-8 pt-8 border-t border-neon-purple/10">
                                <p className="text-sm text-text-secondary/60 mb-4">Social Media</p>
                                <div className="flex gap-4">
                                    {socialLinks.map((social, index) => (
                                        <motion.a
                                            key={social.name}
                                            href={social.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className={`w-10 h-10 rounded-lg border border-neon-purple/20 flex items-center justify-center text-text-secondary transition-all duration-300 ${social.hoverBg} hover:text-white hover:border-transparent`}
                                            whileHover={{ scale: 1.1, y: -3 }}
                                            whileTap={{ scale: 0.95 }}
                                            title={social.name}
                                        >
                                            <social.icon className="w-5 h-5" />
                                        </motion.a>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="glass-card p-6 sm:p-8"
                    >
                        <h3 className="text-xl font-heading font-semibold text-text-primary mb-6">
                            Send Message
                        </h3>

                        <form className="space-y-4" onSubmit={handleSubmit}>
                            <div className="grid sm:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm text-text-secondary">Name</label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="Your Name"
                                        className="w-full bg-black border border-neon-purple/20 rounded-lg px-4 py-3 text-text-primary focus:outline-none focus:border-neon-purple/50 focus:shadow-neon transition-all"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm text-text-secondary">Email</label>
                                    <input
                                        type="email"
                                        required
                                        placeholder="your@email.com"
                                        className="w-full bg-black border border-neon-purple/20 rounded-lg px-4 py-3 text-text-primary focus:outline-none focus:border-neon-purple/50 focus:shadow-neon transition-all"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm text-text-secondary">Subject</label>
                                <input
                                    type="text"
                                    required
                                    placeholder="Project Inquiry"
                                    className="w-full bg-black border border-neon-purple/20 rounded-lg px-4 py-3 text-text-primary focus:outline-none focus:border-neon-purple/50 focus:shadow-neon transition-all"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm text-text-secondary">Message</label>
                                <textarea
                                    rows="4"
                                    required
                                    placeholder="Tell me about your project..."
                                    className="w-full bg-black border border-neon-purple/20 rounded-lg px-4 py-3 text-text-primary focus:outline-none focus:border-neon-purple/50 focus:shadow-neon transition-all resize-none"
                                ></textarea>
                            </div>

                            <motion.button
                                type="submit"
                                disabled={isSending || submitted}
                                className={`w-full neon-button flex items-center justify-center gap-2 mt-4 transition-all duration-300 ${submitted ? 'bg-green-500 border-green-500 text-white shadow-[0_0_20px_rgba(34,197,94,0.5)]' : ''}`}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                {submitted ? (
                                    <>
                                        <HiCheckCircle className="w-5 h-5" />
                                        Message Sent Successfully!
                                    </>
                                ) : isSending ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                        Sending...
                                    </>
                                ) : (
                                    <>
                                        <HiMail className="w-5 h-5" />
                                        Send Message
                                    </>
                                )}
                            </motion.button>
                        </form>
                    </motion.div>
                </div>

                {/* Footer */}
                <motion.footer
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ duration: 0.5, delay: 0.6 }}
                    className="text-center mt-20 pt-8 border-t border-neon-purple/10"
                >
                    <p className="text-text-secondary text-sm">
                        © {new Date().getFullYear()} Feldi. Built with{' '}
                        <span className="text-neon-purple">React</span> &{' '}
                        <span className="text-red-500">❤️</span>
                    </p>
                    <p className="text-text-secondary/60 text-xs mt-2">
                        Designed & Developed by Feldi
                    </p>
                </motion.footer>
            </div>
        </section>
    )
}

export default Contact
