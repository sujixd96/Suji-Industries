import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Target, Lightbulb, Code2, Rocket } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import GlassCard from '@/components/GlassCard.jsx';







function AboutPage() {
  const sections = [
    {
      icon: Code2,
      title: 'Who I am',
      content: 'A full-stack developer passionate about building scalable web applications. I focus on clean code, user experience, and continuous learning. My journey in web development started with curiosity and evolved into a commitment to crafting solutions that make a difference.',
    },
    {
      icon: Rocket,
      title: 'Why I built this',
      content: 'This platform serves as both a knowledge repository and a showcase of my work. I wanted to create a centralized hub where I could document my learning journey, share insights, and demonstrate practical implementations. It reflects my belief that the best way to solidify knowledge is to teach and share it.',
    },
    {
      icon: Target,
      title: 'My vision',
      content: 'To build a comprehensive resource that helps developers at all levels. I envision this platform growing into a community-driven space where knowledge is freely shared, best practices are documented, and real-world solutions are accessible to everyone.',
    },
    {
      icon: Lightbulb,
      title: 'My engineering philosophy',
      content: 'Write code that others can understand. Prioritize maintainability over cleverness. Test thoroughly, deploy confidently. Embrace feedback and iterate continuously. Build with empathy for both users and fellow developers. Never stop learning, and always share what you learn.',
    },
  ];





return (
    <>
      <Helmet>
        <title>About - Suji Industries</title>
        <meta name="description" content="Learn about the vision, philosophy, and purpose behind Suji Industries." />
      </Helmet>

      <div className="min-h-screen">
        <Header />

        <div className="pt-24 px-4 sm:px-6 lg:px-8 pb-12">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-12"
            >
              <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance" style={{ letterSpacing: '-0.02em' }}>
                About Suji Industries
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Building, documenting, and sharing the journey of modern web development
                Building, documenting, and sharing the journey of modern web development
                
              </p>
            </motion.div>

            {/* Section Cards*/}
            {/* Section  */}

            <div className="space-y-8">
              {sections.map((section, index) => {
                const Icon = section.icon;
                return (
                  <motion.div
                    key={section.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >



                    <GlassCard>
                      <div className="flex items-start gap-4">
                        <div className="p-3 rounded-xl bg-primary/10 text-primary flex-shrink-0">
                          <Icon size={28} />
                        </div>
                        <div className="flex-1">
                          <h2 className="text-2xl font-semibold mb-3">{section.title}</h2>
                          <p className="text-muted-foreground leading-relaxed">
                            {section.content}
                          </p>
                        </div>
                      </div>
                    </GlassCard>
                  </motion.div>
                );
              })}
            </div>

        






            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-12"
            >


              <GlassCard className="text-center">
                <h2 className="text-2xl font-semibold mb-4">Let's connect</h2>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  I'm always open to discussing new projects, creative ideas, 
                  or opportunities to be part of your vision.  
                </p>
                <a
                  href="mailto:contact@sujiindustries.com"
                  className="inline-block px-8 py-3 bg-primary text-primary-foreground
                   rounded-xl font-semibold transition-all duration-200 hover:shadow-lg
                    hover:shadow-primary/30 active:scale-95"
                >
                  Get in touch
                </a>
              </GlassCard>


            </motion.div>
          </div>
        </div>

        <Footer />
      </div>
    </>
  );
}



export default AboutPage;