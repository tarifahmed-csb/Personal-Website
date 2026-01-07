import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Code2, Palette, Database, Cloud, Wrench, ExternalLink, Github } from 'lucide-react';

const SectionHeader = ({ label, title, subtitle }) => (
    <div className="mb-16 text-center max-w-3xl mx-auto">
        <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-sm font-semibold text-accent uppercase tracking-widest mb-4"
        >
            {label}
        </motion.span>
        <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-display font-bold mb-6"
        >
            {title}
        </motion.h2>
        <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-secondary leading-relaxed"
        >
            {subtitle}
        </motion.p>
    </div>
);

const About = () => (
    <section id="about" className="section bg-surface">
        <div className="container">
            <div className="grid lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
                {/* Image/Visual */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="relative"
                >
                    <div className="aspect-square rounded-3xl bg-gradient-to-br from-violet-500/10 via-indigo-500/10 to-blue-500/10 border border-border p-8 flex items-center justify-center">
                        <div className="text-9xl">👨‍💻</div>
                    </div>
                    {/* Floating Badge */}
                    <motion.div
                        className="absolute -bottom-4 -right-4 bg-card-bg border border-border rounded-2xl p-4 shadow-lg"
                        animate={{ y: [0, -10, 0] }}
                        transition={{ duration: 3, repeat: Infinity }}
                    >
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                                <Code2 className="text-accent" size={20} />
                            </div>
                            <div>
                                <div className="text-sm font-semibold">Clean Code</div>
                                <div className="text-xs text-secondary">Best Practices</div>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>

                {/* Content */}
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="text-sm font-semibold text-accent uppercase tracking-widest mb-4 block">About Me</span>
                    <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
                        Passionate about creating <span className="gradient-text">impactful</span> solutions
                    </h2>
                    <div className="space-y-4 text-lg text-secondary leading-relaxed mb-8">
                        <p>
                            I'm a full-stack developer with a keen eye for design and a passion for building
                            exceptional digital experiences. With over 5 years of experience, I specialize in
                            creating scalable, performant applications.
                        </p>
                        <p>
                            My approach combines technical excellence with user-centered design, ensuring
                            every project not only works flawlessly but also delights users.
                        </p>
                    </div>

                    {/* Quick Facts */}
                    <div className="grid grid-cols-2 gap-4">
                        {[
                            { icon: Briefcase, label: 'Senior Developer', sublabel: 'Tech Inc.' },
                            { icon: GraduationCap, label: 'CS Degree', sublabel: 'Stanford University' },
                        ].map((item, i) => (
                            <div key={i} className="flex items-center gap-3 p-4 bg-background rounded-xl border border-border">
                                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                                    <item.icon className="text-accent" size={20} />
                                </div>
                                <div>
                                    <div className="text-sm font-semibold">{item.label}</div>
                                    <div className="text-xs text-secondary">{item.sublabel}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </div>
    </section>
);

const Experience = () => {
    const experiences = [
        {
            company: 'Tech Inc.',
            role: 'Senior Full-Stack Developer',
            period: '2022 - Present',
            desc: 'Leading development of enterprise applications, mentoring junior developers, and architecting scalable solutions using React, Node.js, and AWS.',
            tags: ['React', 'Node.js', 'AWS', 'TypeScript']
        },
        {
            company: 'Creative Lab',
            role: 'Full Stack Engineer',
            period: '2020 - 2022',
            desc: 'Built interactive web experiences and internal tools. Improved deployment pipeline reducing release time by 60%.',
            tags: ['Vue.js', 'Python', 'PostgreSQL', 'Docker']
        },
        {
            company: 'Startup Hub',
            role: 'Frontend Developer',
            period: '2018 - 2020',
            desc: 'Developed responsive web applications for high-growth startups. Collaborated closely with design teams to implement pixel-perfect interfaces.',
            tags: ['JavaScript', 'React', 'CSS', 'REST APIs']
        },
    ];

    return (
        <section id="experience" className="section">
            <div className="container">
                <SectionHeader
                    label="Experience"
                    title="Where I've Worked"
                    subtitle="A timeline of my professional journey and the impact I've made along the way."
                />

                <div className="max-w-3xl mx-auto">
                    {experiences.map((exp, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1, duration: 0.5 }}
                            className="relative pl-8 pb-12 last:pb-0 border-l-2 border-border"
                        >
                            {/* Timeline Dot */}
                            <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-accent border-4 border-background shadow-lg" />

                            <div className="card p-6">
                                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                                    <div>
                                        <h3 className="text-xl font-display font-bold">{exp.role}</h3>
                                        <p className="text-accent font-medium">{exp.company}</p>
                                    </div>
                                    <span className="text-sm text-secondary bg-surface px-3 py-1 rounded-full">{exp.period}</span>
                                </div>
                                <p className="text-secondary mb-4 leading-relaxed">{exp.desc}</p>
                                <div className="flex flex-wrap gap-2">
                                    {exp.tags.map(tag => (
                                        <span key={tag} className="tag">{tag}</span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const Skills = () => {
    const skillGroups = [
        {
            icon: Code2,
            category: 'Frontend',
            skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
            color: 'from-violet-500 to-purple-500'
        },
        {
            icon: Database,
            category: 'Backend',
            skills: ['Node.js', 'Python', 'PostgreSQL', 'Redis', 'GraphQL'],
            color: 'from-blue-500 to-cyan-500'
        },
        {
            icon: Cloud,
            category: 'Cloud & DevOps',
            skills: ['AWS', 'Docker', 'Kubernetes', 'CI/CD', 'Terraform'],
            color: 'from-green-500 to-emerald-500'
        },
        {
            icon: Palette,
            category: 'Design',
            skills: ['Figma', 'Adobe XD', 'UI/UX', 'Prototyping', 'Design Systems'],
            color: 'from-pink-500 to-rose-500'
        },
    ];

    return (
        <section id="skills" className="section bg-surface">
            <div className="container">
                <SectionHeader
                    label="Skills"
                    title="My Technical Stack"
                    subtitle="Technologies and tools I use to bring ideas to life."
                />

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
                    {skillGroups.map((group, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1, duration: 0.5 }}
                            className="card p-6 group hover:border-accent/30"
                        >
                            <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${group.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                                <group.icon className="text-white" size={24} />
                            </div>
                            <h3 className="text-lg font-display font-bold mb-4">{group.category}</h3>
                            <div className="flex flex-wrap gap-2">
                                {group.skills.map(skill => (
                                    <span key={skill} className="text-sm text-secondary bg-background px-3 py-1.5 rounded-lg border border-border">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const Projects = () => {
    const projects = [
        {
            title: 'Vision OS Dashboard',
            category: 'Web Application',
            desc: 'A spatial computing-inspired dashboard with real-time data visualization, glassmorphism UI, and fluid animations.',
            tags: ['React', 'Three.js', 'Framer Motion'],
            image: '📊',
            featured: true
        },
        {
            title: 'Stark Pay',
            category: 'Fintech',
            desc: 'Secure payment gateway with multi-currency support, optimized for sub-200ms transaction times.',
            tags: ['Next.js', 'Stripe', 'PostgreSQL'],
            image: '💳'
        },
        {
            title: 'Neural Flow',
            category: 'AI/ML',
            desc: 'Visual workspace for designing and training neural networks with real-time performance metrics.',
            tags: ['React', 'Python', 'TensorFlow'],
            image: '🧠'
        },
        {
            title: 'EcoTrack',
            category: 'IoT Platform',
            desc: 'Environmental monitoring system processing data from 10,000+ sensors in real-time.',
            tags: ['Vue.js', 'Node.js', 'TimescaleDB'],
            image: '🌱'
        },
    ];

    return (
        <section id="projects" className="section">
            <div className="container">
                <SectionHeader
                    label="Projects"
                    title="Featured Work"
                    subtitle="A selection of projects that showcase my skills and passion for building great products."
                />

                <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    {projects.map((project, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1, duration: 0.5 }}
                            className={`card overflow-hidden group cursor-pointer ${project.featured ? 'md:col-span-2' : ''}`}
                        >
                            <div className={`relative ${project.featured ? 'aspect-[21/9]' : 'aspect-video'} bg-gradient-to-br from-violet-500/5 via-indigo-500/5 to-blue-500/5 flex items-center justify-center overflow-hidden`}>
                                <span className={`${project.featured ? 'text-8xl' : 'text-6xl'} group-hover:scale-110 transition-transform duration-500`}>
                                    {project.image}
                                </span>
                                {/* Hover Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                                    <div className="flex gap-3">
                                        <button className="p-3 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors">
                                            <ExternalLink size={20} />
                                        </button>
                                        <button className="p-3 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors">
                                            <Github size={20} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                            <div className="p-6">
                                <span className="text-xs font-semibold text-accent uppercase tracking-widest">{project.category}</span>
                                <h3 className="text-xl font-display font-bold mt-2 mb-3 group-hover:text-accent transition-colors">{project.title}</h3>
                                <p className="text-secondary text-sm leading-relaxed mb-4">{project.desc}</p>
                                <div className="flex flex-wrap gap-2">
                                    {project.tags.map(tag => (
                                        <span key={tag} className="tag !text-xs">{tag}</span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export { About, Experience, Skills, Projects };
