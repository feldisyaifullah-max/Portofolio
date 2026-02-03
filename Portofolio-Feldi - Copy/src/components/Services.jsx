import { motion } from 'framer-motion'

const services = [
    {
        title: "Landing Page",
        icon: "web",
        description: "Professional, responsive, and high-performance landing pages tailored to your brand.",
        price: "200-500k",
        priceLabel: "Starting Price",
        color: "neon-cyan",
        shadow: "shadow-[0_0_30px_rgba(0,240,255,0.2)]",
        borderColor: "group-hover:border-neon-cyan/50"
    },
    {
        title: "Joki Coding",
        icon: "terminal",
        description: "Assistance with coding assignments, bug fixing, and project development.",
        price: "Negotiable",
        priceLabel: "Price",
        color: "neon-purple",
        shadow: "shadow-[0_0_30px_rgba(188,19,254,0.2)]",
        borderColor: "group-hover:border-neon-purple/50"
    },
    {
        title: "Konsultasi",
        icon: "forum",
        description: "Technical consultation, career advice, and project planning discussions.",
        price: "Contact Me",
        priceLabel: "Availability",
        color: "primary",
        shadow: "shadow-[0_0_30px_rgba(71,37,244,0.2)]",
        borderColor: "group-hover:border-primary/50"
    }
]

function Services() {
    return (
        <section className="py-24 px-6 relative overflow-hidden" id="services">
            {/* Background Decorations */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 blur-[150px] rounded-full pointer-events-none -z-10"></div>

            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex flex-col items-center justify-center mb-20 text-center"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6">
                        <span className="material-symbols-outlined text-neon-cyan text-sm" style={{ fontFamily: 'Material Icons, Material Symbols Outlined' }}>magic_button</span>
                        <span className="text-xs font-bold uppercase tracking-widest text-gray-400">Professional Solutions</span>
                    </div>
                    <h2 className="section-title mb-6">My Digital Services</h2>
                    <p className="section-subtitle">Premium web development and consultancy services tailored for your needs.</p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            whileHover={{ y: -10 }}
                            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                            className={`glass-panel p-10 rounded-3xl flex flex-col items-center text-center h-full min-h-[450px] transition-all duration-500 group border border-white/10 ${service.borderColor} ${service.shadow} relative group cursor-pointer`}
                        >
                            {/* Card Background Glow */}
                            <div className={`absolute inset-0 bg-gradient-to-br from-${service.color}/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl`}></div>

                            {/* Top Shine Line */}
                            <div className={`absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-${service.color} to-transparent opacity-30 group-hover:opacity-100 transition-opacity duration-500`}></div>

                            {/* Icon Container */}
                            <div className="relative mb-6">
                                <div className={`absolute inset-0 bg-${service.color}/40 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                                <div className="w-20 h-20 flex items-center justify-center group-hover:scale-125 transition-all duration-500 relative z-10">
                                    <span className={`material-symbols-outlined text-6xl text-${service.color} transition-all duration-500 group-hover:drop-shadow-[0_0_15px_rgba(0,240,255,0.8)]`} style={{ fontFamily: 'Material Icons, Material Symbols Outlined' }}>{service.icon}</span>
                                </div>
                            </div>

                            <h3 className="text-2xl font-black text-white mb-4 uppercase tracking-tighter group-hover:text-neon-cyan transition-colors duration-300 relative z-10">
                                {service.title}
                            </h3>

                            <p className="text-gray-400 text-base mb-10 leading-relaxed font-light relative z-10">
                                {service.description}
                            </p>

                            <div className="mt-auto relative z-10 w-full pt-8 border-t border-white/5">
                                <span className="block text-[10px] text-gray-500 uppercase tracking-[0.3em] mb-2 font-bold">{service.priceLabel}</span>
                                <div className={`text-2xl font-black text-${service.color} group-hover:scale-110 transition-all duration-300 drop-shadow-[0_0_15px_rgba(0,0,0,0.5)]`}>
                                    {service.price}
                                </div>
                            </div>

                            {/* Corner Decorative Element */}
                            <div className={`absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tl from-${service.color}/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-br-3xl`}></div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Services
