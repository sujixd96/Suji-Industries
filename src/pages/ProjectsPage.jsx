
import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import GlassCard from '@/components/GlassCard.jsx';

function ProjectsPage() {
  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'Full-stack e-commerce solution with payment integration, inventory management, and admin dashboard.',
      image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=600&fit=crop',
      tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      liveUrl: '#',
      githubUrl: '#',
    },
    {
      id: 2,
      title: 'Task Management App',
      description: 'Collaborative task management with real-time updates, team workspaces, and progress tracking.',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop',
      tech: ['Next.js', 'Socket.io', 'PostgreSQL', 'Prisma'],
      liveUrl: '#',
      githubUrl: '#',
    },
    {
      id: 3,
      title: 'Social Media Dashboard',
      description: 'Analytics dashboard for social media metrics with data visualization and automated reporting.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
      tech: ['React', 'D3.js', 'Express', 'MongoDB'],
      liveUrl: '#',
      githubUrl: '#',
    },
    {
      id: 4,
      title: 'Real-time Chat Application',
      description: 'Instant messaging platform with group chats, file sharing, and end-to-end encryption.',
      image: 'https://images.unsplash.com/photo-1611606063065-ee7946f0787a?w=800&h=600&fit=crop',
      tech: ['React', 'Socket.io', 'Redis', 'Node.js'],
      liveUrl: '#',
      githubUrl: '#',
    },
    {
      id: 5,
      title: 'Portfolio Builder',
      description: 'Drag-and-drop portfolio builder with customizable templates and one-click deployment.',
      image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&h=600&fit=crop',
      tech: ['Next.js', 'TailwindCSS', 'Vercel', 'Supabase'],
      liveUrl: '#',
      githubUrl: '#',
    },
    {
      id: 6,
      title: 'API Documentation Platform',
      description: 'Interactive API documentation with live testing, code examples, and version control.',
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=600&fit=crop',
      tech: ['React', 'Markdown', 'Express', 'Swagger'],
      liveUrl: '#',
      githubUrl: '#',
    },
  ];

  return (
    <>
      <Helmet>
        <title>Projects - Suji Industries</title>
        <meta name="description" content="Showcase of full-stack web applications and development projects." />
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
                Featured Projects
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Real-world applications built with modern technologies
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Link to={`/projects/${project.id}`}>
                    <GlassCard hover glow className="h-full group">
                      <div className="relative overflow-hidden rounded-xl mb-4">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      </div>

                      <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                        {project.description}
                      </p>

                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.tech.map((tech, i) => (
                          <span
                            key={i}
                            className="px-3 py-1 rounded-lg bg-primary/10 text-primary text-xs font-medium"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-3">
                        <a
                          href={project.liveUrl}
                          onClick={(e) => e.stopPropagation()}
                          className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium transition-all duration-200 hover:shadow-lg hover:shadow-primary/30 active:scale-95"
                        >
                          <ExternalLink size={16} />
                          Live Demo
                        </a>
                        <a
                          href={project.githubUrl}
                          onClick={(e) => e.stopPropagation()}
                          className="p-2 rounded-lg text-muted-foreground hover:bg-muted/30 transition-all duration-200 active:scale-95"
                          aria-label="View on GitHub"
                        >
                          <Github size={20} />
                        </a>
                      </div>
                    </GlassCard>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <Footer />
      </div>
    </>
  );
}

export default ProjectsPage;
