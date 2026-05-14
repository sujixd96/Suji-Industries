
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ExternalLink, Github, ChevronLeft } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import GlassCard from '@/components/GlassCard.jsx';

function ProjectDetailPage() {
  const { id } = useParams();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const project = {
    title: 'E-Commerce Platform',
    description: 'A comprehensive e-commerce solution featuring product management, shopping cart, secure checkout with Stripe integration, order tracking, and an admin dashboard for inventory and sales analytics.',
    image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=1200&h=800&fit=crop',
    tech: ['React', 'Node.js', 'MongoDB', 'Stripe', 'TailwindCSS', 'Express'],
    liveUrl: '#',
    githubUrl: '#',
    screenshots: [
      'https://images.unsplash.com/photo-1557821552-17105176677c?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1556742111-a301076d9d18?w=1200&h=800&fit=crop',
    ],
    challenges: [
      'Implementing secure payment processing with Stripe webhooks',
      'Optimizing database queries for large product catalogs',
      'Building a responsive admin dashboard with real-time analytics',
    ],
    features: [
      'User authentication and authorization',
      'Product search and filtering',
      'Shopping cart with persistent state',
      'Secure payment processing',
      'Order tracking and history',
      'Admin dashboard with analytics',
    ],
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % project.screenshots.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + project.screenshots.length) % project.screenshots.length);
  };

  return (
    <>
      <Helmet>
        <title>{`${project.title} - Projects - Suji Industries`}</title>
        <meta name="description" content={project.description} />
      </Helmet>

      <div className="min-h-screen">
        <Header />

        <div className="pt-24 px-4 sm:px-6 lg:px-8 pb-12">
          <div className="max-w-5xl mx-auto">
            <motion.nav
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="flex items-center gap-2 text-sm text-muted-foreground mb-8"
            >
              <Link to="/projects" className="hover:text-foreground transition-colors duration-200">
                Projects
              </Link>
              <ChevronRight size={16} />
              <span className="text-foreground">{project.title}</span>
            </motion.nav>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-8"
            >
              <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance" style={{ letterSpacing: '-0.02em' }}>
                {project.title}
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-3 mb-6">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="px-4 py-2 rounded-lg bg-primary/10 text-primary font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-4">
                <a
                  href={project.liveUrl}
                  className="flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-xl font-semibold transition-all duration-200 hover:shadow-lg hover:shadow-primary/30 active:scale-95"
                >
                  <ExternalLink size={20} />
                  Live Demo
                </a>
                <a
                  href={project.githubUrl}
                  className="flex items-center gap-2 px-6 py-3 glass-effect rounded-xl font-semibold transition-all duration-200 hover:bg-card/60 active:scale-95"
                >
                  <Github size={20} />
                  View Code
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-8"
            >
              <GlassCard>
                <h2 className="text-2xl font-semibold mb-4">Screenshots</h2>
                <div className="relative">
                  <div className="relative overflow-hidden rounded-xl">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={currentImageIndex}
                        src={project.screenshots[currentImageIndex]}
                        alt={`${project.title} screenshot ${currentImageIndex + 1}`}
                        initial={{ opacity: 0, x: 100 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -100 }}
                        transition={{ duration: 0.3 }}
                        className="w-full h-96 object-cover"
                      />
                    </AnimatePresence>
                  </div>

                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-3 glass-effect rounded-full transition-all duration-200 hover:bg-card/60 active:scale-95"
                    aria-label="Previous image"
                  >
                    <ChevronLeft size={24} />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-3 glass-effect rounded-full transition-all duration-200 hover:bg-card/60 active:scale-95"
                    aria-label="Next image"
                  >
                    <ChevronRight size={24} />
                  </button>

                  <div className="flex justify-center gap-2 mt-4">
                    {project.screenshots.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`w-2 h-2 rounded-full transition-all duration-200 ${
                          index === currentImageIndex
                            ? 'bg-primary w-8'
                            : 'bg-muted-foreground/30'
                        }`}
                        aria-label={`Go to screenshot ${index + 1}`}
                      />
                    ))}
                  </div>
                </div>
              </GlassCard>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <GlassCard>
                  <h2 className="text-2xl font-semibold mb-4">Key Features</h2>
                  <ul className="space-y-3">
                    {project.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span className="text-muted-foreground leading-relaxed">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <GlassCard>
                  <h2 className="text-2xl font-semibold mb-4">Challenges Solved</h2>
                  <ul className="space-y-3">
                    {project.challenges.map((challenge, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="text-secondary mt-1">•</span>
                        <span className="text-muted-foreground leading-relaxed">{challenge}</span>
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <GlassCard>
                <h2 className="text-2xl font-semibold mb-4">Development Process</h2>
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-bold">
                      1
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Planning & Design</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        Created wireframes, defined user flows, and established the technical architecture.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-bold">
                      2
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Development</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        Built the frontend with React, implemented backend APIs with Node.js and Express.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-bold">
                      3
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Testing & Deployment</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        Conducted thorough testing, optimized performance, and deployed to production.
                      </p>
                    </div>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          </div>
        </div>

        <Footer />
      </div>
    </>
  );
}

export default ProjectDetailPage;
