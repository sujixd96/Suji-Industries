
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Copy, Check, Heart } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import GlassCard from '@/components/GlassCard.jsx';
import SearchBar from '@/components/SearchBar.jsx';

function SnippetsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [copiedId, setCopiedId] = useState(null);
  const [favorites, setFavorites] = useState(new Set());

  const categories = ['All', 'Backend', 'Frontend', 'Database', 'Security', 'Utilities'];

  const snippets = [
    {
      id: 1,
      title: 'Express Error Handler',
      category: 'Backend',
      language: 'JavaScript',
      code: `const errorHandler = (err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    success: false,
    error: err.message || 'Server Error'
  });
};

module.exports = errorHandler;`,
    },
    {
      id: 2,
      title: 'Firebase Config',
      category: 'Backend',
      language: 'JavaScript',
      code: `import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: process.env.FIREBASE_API_KEY,
  authDomain: process.env.FIREBASE_AUTH_DOMAIN,
  projectId: process.env.FIREBASE_PROJECT_ID,
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);`,
    },
    {
      id: 3,
      title: 'JWT Middleware',
      category: 'Security',
      language: 'JavaScript',
      code: `const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');
  
  if (!token) {
    return res.status(401).json({ error: 'Access denied' });
  }
  
  try {
    const verified = jwt.verify(token, process.env.JWT_SECRET);
    req.user = verified;
    next();
  } catch (error) {
    res.status(400).json({ error: 'Invalid token' });
  }
};

module.exports = authMiddleware;`,
    },
    {
      id: 4,
      title: 'Axios Interceptor',
      category: 'Frontend',
      language: 'JavaScript',
      code: `import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL,
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = \`Bearer \${token}\`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;`,
    },
    {
      id: 5,
      title: 'MongoDB Connection',
      category: 'Database',
      language: 'JavaScript',
      code: `const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB connected successfully');
  } catch (error) {
    console.error('MongoDB connection failed:', error.message);
    process.exit(1);
  }
};

module.exports = connectDB;`,
    },
    {
      id: 6,
      title: 'Authentication Middleware',
      category: 'Security',
      language: 'JavaScript',
      code: `const authenticate = async (req, res, next) => {
  try {
    const token = req.cookies.token || req.header('Authorization')?.split(' ')[1];
    
    if (!token) {
      return res.status(401).json({ error: 'Authentication required' });
    }
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id;
    next();
  } catch (error) {
    res.status(401).json({ error: 'Invalid or expired token' });
  }
};`,
    },
    {
      id: 7,
      title: 'API Response Handler',
      category: 'Utilities',
      language: 'JavaScript',
      code: `class ApiResponse {
  static success(res, data, message = 'Success', statusCode = 200) {
    return res.status(statusCode).json({
      success: true,
      message,
      data,
    });
  }
  
  static error(res, message = 'Error', statusCode = 500) {
    return res.status(statusCode).json({
      success: false,
      message,
    });
  }
}

module.exports = ApiResponse;`,
    },
  ];

  const filteredSnippets = snippets.filter((snippet) => {
    const matchesSearch = snippet.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         snippet.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || snippet.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleCopy = (id, code) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const toggleFavorite = (id) => {
    setFavorites((prev) => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(id)) {
        newFavorites.delete(id);
      } else {
        newFavorites.add(id);
      }
      return newFavorites;
    });
  };

  return (
    <>
      <Helmet>
        <title>Code Snippets - Suji Industries</title>
        <meta name="description" content="Reusable code snippets for backend, frontend, database, and security implementations." />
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
                Code Snippets
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Ready-to-use code for your next project
              </p>
            </motion.div>

            <div className="mb-8 space-y-4">
              <SearchBar
                value={searchQuery}
                onChange={setSearchQuery}
                placeholder="Search snippets by name or category..."
              />

              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      selectedCategory === category
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted/30 text-muted-foreground hover:bg-muted/50'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredSnippets.map((snippet, index) => (
                <GlassCard key={snippet.id} delay={index * 0.05}>
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-semibold mb-1">{snippet.title}</h3>
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-1 rounded-lg bg-primary/10 text-primary text-xs font-medium">
                          {snippet.category}
                        </span>
                        <span className="text-xs text-muted-foreground">{snippet.language}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => toggleFavorite(snippet.id)}
                        className={`p-2 rounded-lg transition-all duration-200 active:scale-95 ${
                          favorites.has(snippet.id)
                            ? 'text-secondary bg-secondary/10'
                            : 'text-muted-foreground hover:bg-muted/30'
                        }`}
                        aria-label="Toggle favorite"
                      >
                        <Heart size={18} fill={favorites.has(snippet.id) ? 'currentColor' : 'none'} />
                      </button>
                      <button
                        onClick={() => handleCopy(snippet.id, snippet.code)}
                        className="p-2 rounded-lg text-muted-foreground hover:bg-muted/30 transition-all duration-200 active:scale-95"
                        aria-label="Copy code"
                      >
                        {copiedId === snippet.id ? (
                          <Check size={18} className="text-green-400" />
                        ) : (
                          <Copy size={18} />
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="glass-effect rounded-xl overflow-hidden">
                    <pre className="p-4 overflow-x-auto text-sm leading-relaxed">
                      <code className="text-muted-foreground">{snippet.code}</code>
                    </pre>
                  </div>
                </GlassCard>
              ))}
            </div>

            {filteredSnippets.length === 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-12"
              >
                <p className="text-lg text-muted-foreground">No snippets found matching your search.</p>
              </motion.div>
            )}
          </div>
        </div>

        <Footer />
      </div>
    </>
  );
}

export default SnippetsPage;
