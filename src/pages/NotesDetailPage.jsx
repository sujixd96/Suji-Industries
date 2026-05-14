
import React from 'react';
import { Helmet } from 'react-helmet';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import GlassCard from '@/components/GlassCard.jsx';
import CodeBlock from '@/components/CodeBlock.jsx';

function NotesDetailPage() {
  const { category, topic } = useParams();

  const exampleCode = `const express = require('express');
const app = express();

app.get('/api/users', async (req, res) => {
  try {
    const users = await User.find();
    res.json({ success: true, data: users });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});`;

  return (
    <>
      <Helmet>
        <title>{`${topic} - ${category} - Suji Industries`}</title>
        <meta name="description" content={`Learn about ${topic} in ${category} development.`} />
      </Helmet>

      <div className="min-h-screen">
        <Header />

        <div className="pt-24 px-4 sm:px-6 lg:px-8 pb-12">
          <div className="max-w-4xl mx-auto">
            <motion.nav
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="flex items-center gap-2 text-sm text-muted-foreground mb-8"
            >
              <Link to="/notes" className="hover:text-foreground transition-colors duration-200">
                Notes
              </Link>
              <ChevronRight size={16} />
              <Link to={`/notes/${category}`} className="hover:text-foreground transition-colors duration-200">
                {category}
              </Link>
              <ChevronRight size={16} />
              <span className="text-foreground">{topic}</span>
            </motion.nav>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance" style={{ letterSpacing: '-0.02em' }}>
                {topic}
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <GlassCard className="mb-8">
                <h2 className="text-2xl font-semibold mb-4">Overview</h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  This comprehensive guide covers the fundamentals and advanced concepts of {topic}. 
                  You'll learn best practices, common patterns, and real-world applications.
                </p>

                <h3 className="text-xl font-semibold mb-3">Key Concepts</h3>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span className="text-muted-foreground leading-relaxed">Understanding the core principles and architecture</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span className="text-muted-foreground leading-relaxed">Implementing best practices for production environments</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span className="text-muted-foreground leading-relaxed">Common pitfalls and how to avoid them</span>
                  </li>
                </ul>

                <h3 className="text-xl font-semibold mb-3">Code Example</h3>
                <CodeBlock
                  code={exampleCode}
                  language="javascript"
                  fileName="server.js"
                  collapsible={true}
                />

                <h3 className="text-xl font-semibold mb-3 mt-6">Additional Resources</h3>
                <div className="space-y-2">
                  <a href="#" className="block p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors duration-200">
                    <span className="font-medium">Official Documentation</span>
                    <p className="text-sm text-muted-foreground">Comprehensive reference and guides</p>
                  </a>
                  <a href="#" className="block p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors duration-200">
                    <span className="font-medium">Community Examples</span>
                    <p className="text-sm text-muted-foreground">Real-world implementations and patterns</p>
                  </a>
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

export default NotesDetailPage;
