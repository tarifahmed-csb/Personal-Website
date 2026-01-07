import { motion } from 'framer-motion';
import { Github, Linkedin, FileText, Menu, X, Moon, Sun } from 'lucide-react';
import { useState, useEffect } from 'react';

const Navbar = ({ isDark, toggleTheme }) => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('');

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);

            // Update active section based on scroll position
            const sections = ['about', 'experience', 'skills', 'projects', 'contact'];
            for (const section of sections.reverse()) {
                const element = document.getElementById(section);
                if (element && window.scrollY >= element.offsetTop - 200) {
                    setActiveSection(section);
                    break;
                }
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'About', href: '#about' },
        { name: 'Experience', href: '#experience' },
        { name: 'Skills', href: '#skills' },
        { name: 'Projects', href: '#projects' },
        { name: 'Contact', href: '#contact' },
    ];

    const scrollToSection = (e, href) => {
        e.preventDefault();
        const targetId = href.substring(1);
        const element = document.getElementById(targetId);
        if (element) {
            const offset = 80;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - offset;
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
        setIsMobileMenuOpen(false);
    };

    return (
        <>
            <motion.nav
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ${isScrolled
                    ? 'w-[calc(100%-48px)] max-w-3xl glass rounded-2xl shadow-lg'
                    : 'w-[calc(100%-48px)] max-w-4xl'
                    }`}
            >
                <div className={`flex items-center justify-between ${isScrolled ? 'px-5 py-3' : 'px-3 py-3'}`}>
                    {/* Logo */}
                    <motion.a
                        href="#"
                        className="text-xl font-display font-bold tracking-tight"
                        whileHover={{ scale: 1.02 }}
                        onClick={(e) => {
                            e.preventDefault();
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                    >
                        <span className="gradient-text">Portfolio</span>
                    </motion.a>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center gap-2">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                onClick={(e) => scrollToSection(e, link.href)}
                                className={`relative px-5 py-2.5 text-sm font-medium transition-all duration-300 rounded-xl ${activeSection === link.href.substring(1)
                                    ? 'text-accent'
                                    : 'text-secondary hover:text-text'
                                    }`}
                            >
                                {link.name}
                                {activeSection === link.href.substring(1) && (
                                    <motion.div
                                        layoutId="activeNav"
                                        className="absolute inset-0 bg-accent/10 rounded-xl -z-10"
                                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                    />
                                )}
                            </a>
                        ))}
                    </div>

                    {/* Right Actions */}
                    <div className="hidden md:flex items-center gap-3">
                        <button
                            onClick={toggleTheme}
                            className="p-2.5 rounded-xl hover:bg-border transition-colors"
                            aria-label="Toggle theme"
                        >
                            {isDark ? <Sun size={18} /> : <Moon size={18} />}
                        </button>

                        <div className="w-px h-5 bg-border" />

                        <a
                            href="https://github.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2.5 rounded-xl hover:bg-border transition-colors"
                        >
                            <Github size={18} />
                        </a>
                        <a
                            href="https://linkedin.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2.5 rounded-xl hover:bg-border transition-colors"
                        >
                            <Linkedin size={18} />
                        </a>

                        <a href="#contact" onClick={(e) => scrollToSection(e, '#contact')} className="btn btn-primary !py-2.5 !px-5 !text-sm">
                            <FileText size={16} />
                            Resume
                        </a>
                    </div>

                    {/* Mobile Toggle */}
                    <div className="flex md:hidden items-center gap-2">
                        <button
                            onClick={toggleTheme}
                            className="p-2.5 rounded-xl hover:bg-border transition-colors"
                        >
                            {isDark ? <Sun size={18} /> : <Moon size={18} />}
                        </button>
                        <button
                            className="p-2.5 rounded-xl hover:bg-border transition-colors"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        >
                            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
                        </button>
                    </div>
                </div>
            </motion.nav>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="fixed top-20 left-4 right-4 glass rounded-2xl p-6 z-40 shadow-xl md:hidden"
                >
                    <div className="flex flex-col gap-2">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                onClick={(e) => scrollToSection(e, link.href)}
                                className={`px-4 py-3 text-lg font-medium rounded-xl transition-all ${activeSection === link.href.substring(1)
                                    ? 'bg-accent/10 text-accent'
                                    : 'hover:bg-border'
                                    }`}
                            >
                                {link.name}
                            </a>
                        ))}
                        <div className="h-px bg-border my-2" />
                        <div className="flex items-center gap-4 px-4 py-2">
                            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="p-3 bg-surface rounded-xl">
                                <Github size={20} />
                            </a>
                            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-3 bg-surface rounded-xl">
                                <Linkedin size={20} />
                            </a>
                            <a href="#contact" onClick={(e) => scrollToSection(e, '#contact')} className="btn btn-primary flex-1 justify-center !py-3">
                                Resume
                            </a>
                        </div>
                    </div>
                </motion.div>
            )}
        </>
    );
};

export default Navbar;
