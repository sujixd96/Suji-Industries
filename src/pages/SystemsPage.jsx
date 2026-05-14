
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import { Layers, ChevronRight, Menu, X, ArrowRight } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import GlassCard from '@/components/GlassCard.jsx';

function SystemsPage() {
  const [selectedSystem, setSelectedSystem] = useState('E-Commerce System');
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const systems = [
    { name: 'E-Commerce System', difficulty: 'Advanced', tech: ['React', 'Node.js', 'MongoDB', 'Stripe'] },
    { name: 'SaaS Authentication', difficulty: 'Intermediate', tech: ['Next.js', 'Prisma', 'PostgreSQL'] },
    { name: 'Payment Gateway', difficulty: 'Advanced', tech: ['Express', 'Stripe', 'Webhooks'] },
    { name: 'REST API Architecture', difficulty: 'Intermediate', tech: ['Node.js', 'Express', 'MongoDB'] },
    { name: 'Admin Dashboard', difficulty: 'Intermediate', tech: ['React', 'TailwindCSS', 'Charts'] },
    { name: 'JWT Authentication', difficulty: 'Beginner', tech: ['Node.js', 'JWT', 'bcrypt'] },
    { name: 'Real-time Chat System', difficulty: 'Advanced', tech: ['Socket.io', 'Redis', 'MongoDB'] },
  ];

  const topics = {
    'E-Commerce System': ['Frontend Flow', 'Backend Structure', 'Database Design', 'API Routes', 'Payment Integration', 'Security', 'Deployment'],
    'SaaS Authentication': ['User Registration', 'Login Flow', 'Session Management', 'OAuth Integration', 'Password Reset', 'Email Verification'],
    'Payment Gateway': ['Stripe Setup', 'Payment Intent', 'Webhooks', 'Subscription Management', 'Refunds', 'Security'],
    'REST API Architecture': ['Route Structure', 'Middleware', 'Error Handling', 'Validation', 'Authentication', 'Documentation'],
    'Admin Dashboard': ['Layout Design', 'Data Visualization', 'User Management', 'Analytics', 'Settings', 'Permissions'],
    'JWT Authentication': ['Token Generation', 'Token Verification', 'Refresh Tokens', 'Middleware', 'Security Best Practices'],
    'Real-time Chat System': ['Socket Connection', 'Message Broadcasting', 'Room Management', 'Typing Indicators', 'File Sharing', 'Notifications'],
  };

  const handleTopicClick = (topic) => {
    setSelectedTopic(topic);
    if (window.innerWidth < 768) {
      setIsSidebarOpen(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>System Architectures - Suji Industries</title>
        <meta name="description" content="Production-ready system architectures and design patterns for modern web applications." />
      </Helmet>

      <div className="min-h-screen">
        <Header />

        <div className="pt-24 px-4 sm:px-6 lg:px-8 pb-12">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-8"
            >
              <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance" style={{ letterSpacing: '-0.02em' }}>
                System Architectures
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Production-ready patterns and complete system designs
              </p>
            </motion.div>

            <div className="flex gap-6">
              <button
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="md:hidden fixed bottom-6 right-6 z-40 p-4 bg-primary text-primary-foreground rounded-full shadow-lg transition-all duration-200 active:scale-95"
                aria-label="Toggle sidebar"
              >
                {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
              </button>

              <AnimatePresence>
                {(isSidebarOpen || window.innerWidth >= 768) && (
                  <motion.aside
                    initial={{ x: -300, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -300, opacity: 0 }}
                    transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                    className="fixed md:sticky top-24 left-0 w-80 h-[calc(100vh-8rem)] overflow-y-auto glass-effect rounded-2xl p-6 z-30 md:z-0"
                  >
                    <h2 className="text-xl font-semibold mb-4">Systems</h2>
                    <div className="space-y-3">
                      {systems.map((system, index) => (
                        <motion.button
                          key={system.name}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                          onClick={() => {
                            setSelectedSystem(system.name);
                            setSelectedTopic(null);
                          }}
                          className={`w-full text-left p-4 rounded-xl transition-all duration-200 ${
                            selectedSystem === system.name
                              ? 'bg-primary/10 border border-primary/30'
                              : 'bg-muted/30 hover:bg-muted/50'
                          }`}
                        >
                          <div className="flex items-start justify-between mb-2">
                            <h3 className="font-semibold">{system.name}</h3>
                            <span className={`px-2 py-1 rounded text-xs font-medium ${
                              system.difficulty === 'Advanced' 
                                ? 'bg-secondary/10 text-secondary' 
                                : system.difficulty === 'Intermediate'
                                ? 'bg-primary/10 text-primary'
                                : 'bg-muted text-muted-foreground'
                            }`}>
                              {system.difficulty}
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-1">
                            {system.tech.slice(0, 2).map((tech, i) => (
                              <span key={i} className="px-2 py-0.5 rounded bg-muted/50 text-xs">
                                {tech}
                              </span>
                            ))}
                            {system.tech.length > 2 && (
                              <span className="px-2 py-0.5 rounded bg-muted/50 text-xs">
                                +{system.tech.length - 2}
                              </span>
                            )}
                          </div>
                        </motion.button>
                      ))}
                    </div>
                  </motion.aside>
                )}
              </AnimatePresence>

              <div className="flex-1 md:ml-0">
                <GlassCard className="mb-6">
                  <h2 className="text-2xl font-semibold mb-4">{selectedSystem} Topics</h2>
                  <div className="space-y-2">
                    {topics[selectedSystem]?.map((topic, index) => (
                      <motion.button
                        key={topic}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        onClick={() => handleTopicClick(topic)}
                        className={`w-full text-left p-4 rounded-xl transition-all duration-200 flex items-center justify-between group ${
                          selectedTopic === topic
                            ? 'bg-primary/10 border border-primary/30'
                            : 'bg-muted/30 hover:bg-muted/50'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <Layers size={20} className="text-primary" />
                          <span className="font-medium">{topic}</span>
                        </div>
                        <ChevronRight
                          size={20}
                          className={`text-muted-foreground transition-transform duration-200 ${
                            selectedTopic === topic ? 'rotate-90' : 'group-hover:translate-x-1'
                          }`}
                        />
                      </motion.button>
                    ))}
                  </div>
                </GlassCard>

                <GlassCard>
                  <h3 className="text-xl font-semibold mb-6">Architecture Flow</h3>
                  <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    {['Frontend', 'API', 'Middleware', 'Database', 'Response'].map((step, index) => (
                      <React.Fragment key={step}>
                        <motion.div
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: index * 0.1 }}
                          className="flex-1 text-center"
                        >
                          <div className="w-full p-4 rounded-xl bg-primary/10 border border-primary/30">
                            <span className="font-semibold text-primary">{step}</span>
                          </div>
                        </motion.div>
                        {index < 4 && (
                          <motion.div
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 + 0.05 }}
                          >
                            <ArrowRight className="text-muted-foreground hidden md:block" size={24} />
                            <ChevronRight className="text-muted-foreground md:hidden rotate-90" size={24} />
                          </motion.div>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </GlassCard>

                <AnimatePresence mode="wait">
                  {selectedTopic && (
                    <motion.div
                      key={selectedTopic}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.3 }}
                      className="mt-6"
                    >
                      <GlassCard>
                        <h3 className="text-2xl font-bold mb-4">{selectedTopic}</h3>
                        <p className="text-muted-foreground leading-relaxed mb-4">
                          Detailed explanation of {selectedTopic} in the context of {selectedSystem}. 
                          This section covers implementation details, best practices, and common patterns.
                        </p>
                        <div className="space-y-3">
                          <div className="p-3 rounded-lg bg-muted/30">
                            <span className="font-medium">Implementation approach</span>
                            <p className="text-sm text-muted-foreground mt-1">Step-by-step guide to building this component</p>
                          </div>
                          <div className="p-3 rounded-lg bg-muted/30">
                            <span className="font-medium">Best practices</span>
                            <p className="text-sm text-muted-foreground mt-1">Industry-standard patterns and conventions</p>
                          </div>
                        </div>
                      </GlassCard>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

        <Footer />
      </div>
    </>
  );
}

export default SystemsPage;
