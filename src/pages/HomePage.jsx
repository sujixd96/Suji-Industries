
import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown, Code, Database, Layers, FileText } from 'lucide-react';
import GlassCard from '@/components/GlassCard.jsx';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';

function HomePage() {
  const featuredNotes = [
    { title: 'React Hooks Deep Dive', category: 'React.js', description: 'Master useState, useEffect, and custom hooks', icon: Code },
    { title: 'Node.js Best Practices', category: 'Node.js', description: 'Production-ready patterns and architecture', icon: Layers },
    { title: 'Full Stack Authentication', category: 'Full Stack', description: 'JWT, sessions, and OAuth implementation', icon: Database },
  ];

  const featuredSystems = [
    { title: 'E-Commerce System', difficulty: 'Advanced', tech: ['React', 'Node.js', 'MongoDB'] },
    { title: 'SaaS Authentication', difficulty: 'Intermediate', tech: ['Next.js', 'Prisma', 'PostgreSQL'] },
  ];

  const latestSnippets = [
    { title: 'Express Error Handler', language: 'JavaScript', category: 'Backend' },
    { title: 'JWT Middleware', language: 'JavaScript', category: 'Security' },
    { title: 'MongoDB Connection', language: 'JavaScript', category: 'Database' },
  ];

  return (
    <>
      <Helmet>
        <title>Suji Industries - Build. Document. Scale.</title>
        <meta name="description" content="A comprehensive developer resource hub featuring notes, system architectures, code snippets, and projects." />
      </Helmet>

      <div className="min-h-screen">
        <Header />

        <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-16">
          <div className="max-w-5xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 text-balance" style={{ letterSpacing: '-0.02em' }}>
                Build. Document.{' '}
                <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  Scale.
                </span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed"
            >
              Your comprehensive developer resource hub. Explore curated notes, system architectures, reusable snippets, and real-world projects.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link
                to="/notes"
                className="group px-8 py-4 bg-primary text-primary-foreground rounded-xl font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-primary/30 active:scale-95 flex items-center gap-2"
              >
                Get Started
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
              <Link
                to="/projects"
                className="px-8 py-4 glass-effect rounded-xl font-semibold transition-all duration-300 hover:bg-card/60 active:scale-95"
              >
                Explore Projects
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1 }}
              className="absolute bottom-12 left-1/2 -translate-x-1/2"
            >
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <ChevronDown size={32} className="text-muted-foreground" />
              </motion.div>
            </motion.div>
          </div>
        </section>

        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Featured Notes</h2>
              <p className="text-lg text-muted-foreground">Deep dives into modern web development</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredNotes.map((note, index) => {
                const Icon = note.icon;
                return (
                  <GlassCard key={index} delay={index * 0.1} glow>
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-xl bg-primary/10 text-primary">
                        <Icon size={24} />
                      </div>
                      <div className="flex-1">
                        <span className="text-xs font-medium text-primary mb-2 block">{note.category}</span>
                        <h3 className="text-xl font-semibold mb-2">{note.title}</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">{note.description}</p>
                      </div>
                    </div>
                  </GlassCard>
                );
              })}
            </div>
          </div>
        </section>

        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Featured Systems</h2>
              <p className="text-lg text-muted-foreground">Production-ready architecture patterns</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {featuredSystems.map((system, index) => (
                <GlassCard key={index} delay={index * 0.1}>
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-2xl font-semibold">{system.title}</h3>
                    <span className={`px-3 py-1 rounded-lg text-xs font-medium ${
                      system.difficulty === 'Advanced' 
                        ? 'bg-secondary/10 text-secondary' 
                        : 'bg-primary/10 text-primary'
                    }`}>
                      {system.difficulty}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {system.tech.map((tech, i) => (
                      <span key={i} className="px-3 py-1 rounded-lg bg-muted text-sm font-medium">
                        {tech}
                      </span>
                    ))}
                  </div>
                </GlassCard>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Latest Snippets</h2>
              <p className="text-lg text-muted-foreground">Ready-to-use code for your projects</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {latestSnippets.map((snippet, index) => (
                <GlassCard key={index} delay={index * 0.1}>
                  <div className="flex items-center gap-2 mb-3">
                    <FileText size={20} className="text-primary" />
                    <span className="text-xs font-medium text-muted-foreground">{snippet.language}</span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{snippet.title}</h3>
                  <span className="inline-block px-3 py-1 rounded-lg bg-primary/10 text-primary text-xs font-medium">
                    {snippet.category}
                  </span>
                </GlassCard>
              ))}
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}

export default HomePage;
