import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import GlassCard from '@/components/GlassCard.jsx';
import {
  FileText,
  ChevronRight,
  Menu,
  X,
  Globe,
  Palette,
  Zap,
  Server,
  Atom,
  Triangle,
  Layers3
} from 'lucide-react';


function NotesPage() {
  const [selectedCategory, setSelectedCategory] = useState('HTML');
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);


const categories = [
  { name: 'HTML', icon: Globe, description: 'Structure and semantics' },
  { name: 'HTML', icon: Globe, Description : 'Stucture and semantics'},
  { name: 'CSS', icon: Globe, description : 'Stucture and semantics'},
  { name: 'JS', icon: Globe, description : 'Layout and design'},
  { name: 'CSS', icon: Palette, description: 'Styling and layouts' },
  { name: 'JavaScript', icon: Zap, description: 'Core language features' },
  { name: 'Node.js', icon: Server, description: 'Server-side JavaScript' },
  { name: 'React.js', icon: Atom, description: 'UI component library' },
  { name: 'Next.js', icon: Triangle, description: 'React framework' },
  { name: 'Full Stack', icon: Layers3, description: 'End-to-end development' },
];


const topics = {
    'HTML': ['Basic HTML', 'Semantic Tags', 'Forms', 'Tables', 'SEO Basics'],
    'CSS': ['Selectors', 'Flexbox', 'Grid', 'Animations', 'Responsive Design'],
    'JavaScript': ['Variables', 'Functions', 'Arrays', 'Objects', 'Promises', 'Async/Await'],
    'Node.js': ['Modules', 'Express.js', 'Middleware', 'File System', 'Streams'],
    'React.js': ['Components', 'Hooks', 'State Management', 'Context API', 'React Router'],
    'Next.js': ['Pages', 'API Routes', 'SSR', 'SSG', 'Image Optimization'],
    'Full Stack': ['Authentication', 'Database Design', 'API Development', 'Deployment', 'Security'],
  };

const topicContent = {
    'Basic HTML': {
      title: 'Basic HTML',
      content: 'HTML (HyperText Markup Language) is the standard markup language for creating web pages. It describes the structure of a web page semantically and originally included cues for the appearance of the document.',
      sections: [
        { heading: 'Document Structure', text: 'Every HTML document starts with a DOCTYPE declaration and contains html, head, and body elements.' },
        { heading: 'Common Elements', text: 'Headings (h1-h6), paragraphs (p), links (a), images (img), and divisions (div) are fundamental building blocks.' },
      ],
    },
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
        <title>Notes - Suji Industries</title>
        <meta name="description" content="Comprehensive development notes covering HTML, CSS, JavaScript, React, Node.js, and more." />
      </Helmet>

<Helmet>
        <title>Notes - Suji Industries</title>
        <meta name="description" content="Comprehensive development notes covering HTML, CSS, JavaScript, React, Node.js, and more." />
        <meta name="keywords" content="web development notes, HTML, CSS, JavaScript, React, Node.js, Next.js, full stack development" />
        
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
                Development Notes
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Curated knowledge base for modern web development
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
                    <h2 className="text-xl font-semibold mb-4">Categories</h2>
                    <div className="space-y-3">
                      {categories.map((category, index) => (
                        <motion.button
                          key={category.name}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                          onClick={() => {
                            setSelectedCategory(category.name);
                            setSelectedTopic(null);
                          }}
                          className={`w-full text-left p-4 rounded-xl transition-all duration-200 ${
                            selectedCategory === category.name
                              ? 'bg-primary/10 border border-primary/30'
                              : 'bg-muted/30 hover:bg-muted/50'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                           <category.icon size={26} className="text-primary shrink-0" />
                            <div className="flex-1">
                              <h3 className="font-semibold">{category.name}</h3>
                              <p className="text-xs text-muted-foreground">{category.description}</p>
                            </div>
                          </div>
                        </motion.button>
                      ))}
                    </div>
                  </motion.aside>
                )}
</AnimatePresence>
  
  
  
  
              <div className="flex-1 md:ml-0">
                <GlassCard className="mb-6">
                  <h2 className="text-2xl font-semibold mb-4">{selectedCategory} Topics</h2>
                  <div className="space-y-2">
                    {topics[selectedCategory]?.map((topic, index) => (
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
                          <FileText size={20} className="text-primary" />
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

                <AnimatePresence mode="wait">
                  {selectedTopic && topicContent[selectedTopic] && (
                    <motion.div
                      key={selectedTopic}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.3 }}
                    >
                      <GlassCard>
                        <h2 className="text-3xl font-bold mb-4">{topicContent[selectedTopic].title}</h2>
                        <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                          {topicContent[selectedTopic].content}
                        </p>
                        {topicContent[selectedTopic].sections.map((section, index) => (
                          <div key={index} className="mb-6">
                            <h3 className="text-xl font-semibold mb-2">{section.heading}</h3>
                            <p className="text-muted-foreground leading-relaxed">{section.text}</p>
                          </div>
                        ))}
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

export default NotesPage;

