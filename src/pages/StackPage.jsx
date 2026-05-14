
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Code, Database, Palette, Server, Zap, Shield } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import GlassCard from '@/components/GlassCard.jsx';

function StackPage() {
  const technologies = [
    {
      name: 'React',
      icon: Code,
      category: 'Frontend',
      experience: 'Expert',
      description: 'My go-to library for building interactive UIs. The component-based architecture and hooks make development intuitive and maintainable.',
      features: ['Component reusability', 'Virtual DOM performance', 'Rich ecosystem', 'Strong community'],
      projects: ['E-Commerce Platform', 'Task Manager', 'Social Dashboard'],
    },
    {
      name: 'Next.js',
      icon: Zap,
      category: 'Framework',
      experience: 'Advanced',
      description: 'Perfect for production apps requiring SSR, SSG, and optimal performance. The file-based routing and API routes streamline development.',
      features: ['Server-side rendering', 'Static generation', 'API routes', 'Image optimization'],
      projects: ['Portfolio Builder', 'SaaS Platform'],
    },
    {
      name: 'Node.js',
      icon: Server,
      category: 'Backend',
      experience: 'Expert',
      description: 'Enables full-stack JavaScript development. The event-driven architecture handles concurrent requests efficiently.',
      features: ['Non-blocking I/O', 'NPM ecosystem', 'Scalable architecture', 'Real-time capabilities'],
      projects: ['REST APIs', 'Chat System', 'Payment Gateway'],
    },
    {
      name: 'MongoDB',
      icon: Database,
      category: 'Database',
      experience: 'Advanced',
      description: 'Flexible document database that scales with application needs. Schema-less design allows rapid iteration.',
      features: ['Flexible schema', 'Horizontal scaling', 'Rich queries', 'Aggregation pipeline'],
      projects: ['E-Commerce', 'User Management', 'Analytics'],
    },
    {
      name: 'PostgreSQL',
      icon: Database,
      category: 'Database',
      experience: 'Intermediate',
      description: 'Robust relational database for complex data relationships. ACID compliance ensures data integrity.',
      features: ['ACID compliance', 'Complex queries', 'JSON support', 'Full-text search'],
      projects: ['SaaS Auth', 'Admin Dashboard'],
    },
    {
      name: 'TailwindCSS',
      icon: Palette,
      category: 'Styling',
      experience: 'Expert',
      description: 'Utility-first CSS framework that speeds up development. Consistent design system with minimal custom CSS.',
      features: ['Utility classes', 'Responsive design', 'Dark mode', 'Custom themes'],
      projects: ['All recent projects'],
    },
    {
      name: 'Prisma',
      icon: Shield,
      category: 'ORM',
      experience: 'Advanced',
      description: 'Type-safe database client that improves developer experience. Auto-generated types prevent runtime errors.',
      features: ['Type safety', 'Auto-completion', 'Migrations', 'Query builder'],
      projects: ['SaaS Platform', 'API Services'],
    },
    {
      name: 'Firebase',
      icon: Zap,
      category: 'Backend',
      experience: 'Intermediate',
      description: 'Rapid development platform for real-time apps. Authentication and hosting simplify deployment.',
      features: ['Real-time database', 'Authentication', 'Cloud functions', 'Hosting'],
      projects: ['Chat App', 'Real-time Dashboard'],
    },
  ];

  const getExperienceColor = (level) => {
    switch (level) {
      case 'Expert':
        return 'bg-primary/10 text-primary';
      case 'Advanced':
        return 'bg-secondary/10 text-secondary';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <>
      <Helmet>
        <title>Tech Stack - Suji Industries</title>
        <meta name="description" content="Technologies and tools I use to build modern web applications." />
      </Helmet>

      <div className="min-h-screen">
        <Header />

        <div className="pt-24 px-4 sm:px-6 lg:px-8 pb-12">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-12"
            >
              <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance" style={{ letterSpacing: '-0.02em' }}>
                My Tech Stack
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Technologies I use to build scalable, performant applications
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {technologies.map((tech, index) => {
                const Icon = tech.icon;
                return (
                  <GlassCard key={tech.name} delay={index * 0.05} glow>
                    <div className="flex items-start gap-4 mb-4">
                      <div className="p-3 rounded-xl bg-primary/10 text-primary">
                        <Icon size={28} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="text-2xl font-semibold">{tech.name}</h3>
                          <span className={`px-3 py-1 rounded-lg text-xs font-medium ${getExperienceColor(tech.experience)}`}>
                            {tech.experience}
                          </span>
                        </div>
                        <span className="text-sm text-muted-foreground">{tech.category}</span>
                      </div>
                    </div>

                    <h4 className="font-semibold mb-2">Why I use this</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                      {tech.description}
                    </p>

                    <h4 className="font-semibold mb-2">Favorite features</h4>
                    <ul className="space-y-1 mb-4">
                      {tech.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm">
                          <span className="text-primary mt-0.5">•</span>
                          <span className="text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <h4 className="font-semibold mb-2">Used in</h4>
                    <div className="flex flex-wrap gap-2">
                      {tech.projects.map((project, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 rounded-lg bg-muted/30 text-xs font-medium"
                        >
                          {project}
                        </span>
                      ))}
                    </div>
                  </GlassCard>
                );
              })}
            </div>
          </div>
        </div>

        <Footer />
      </div>
    </>
  );
}

export default StackPage;
