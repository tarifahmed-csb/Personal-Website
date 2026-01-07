import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Twitter, ArrowUpRight } from 'lucide-react';

const Contact = () => {
    const socialLinks = [
        { icon: Github, label: 'GitHub', href: 'https://github.com' },
        { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com' },
        { icon: Twitter, label: 'Twitter', href: 'https://twitter.com' },
    ];

    return (
        <section id="contact" className="section bg-surface">
            <div className="container">
                <div className="max-w-4xl mx-auto">
                    {/* Main CTA */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <span className="text-sm font-semibold text-accent uppercase tracking-widest mb-4 block">Get in Touch</span>
                        <h2 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold mb-6 leading-tight">
                            Let's build something
                            <br />
                            <span className="gradient-text">amazing together</span>
                        </h2>
                        <p className="text-lg text-secondary max-w-2xl mx-auto mb-10">
                            Have a project in mind or just want to chat? I'm always excited to connect
                            with fellow developers and explore new opportunities.
                        </p>

                        <motion.a
                            href="mailto:hello@portfolio.dev"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="btn btn-primary text-lg px-10 py-5 inline-flex"
                        >
                            <Mail size={22} />
                            hello@portfolio.dev
                            <ArrowUpRight size={20} />
                        </motion.a>
                    </motion.div>

                    {/* Social Links */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="flex items-center justify-center gap-4 mb-20"
                    >
                        {socialLinks.map((link, i) => (
                            <motion.a
                                key={i}
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ scale: 1.1, y: -2 }}
                                className="w-14 h-14 rounded-2xl bg-card-bg border border-border flex items-center justify-center hover:border-accent hover:text-accent transition-colors"
                            >
                                <link.icon size={24} />
                            </motion.a>
                        ))}
                    </motion.div>

                    {/* Footer */}
                    <footer className="pt-10 border-t border-border">
                        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-secondary text-sm">
                            <div className="flex items-center gap-2">
                                <span className="font-display font-bold text-text text-lg gradient-text">Portfolio</span>
                            </div>

                            <p>© 2026 Crafted with precision & passion</p>

                            <div className="flex items-center gap-6">
                                <a href="#" className="hover:text-text transition-colors">Privacy</a>
                                <a href="#" className="hover:text-text transition-colors">Terms</a>
                            </div>
                        </div>
                    </footer>
                </div>
            </div>
        </section>
    );
};

export default Contact;
