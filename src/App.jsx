
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ScrollToTop from '@/components/ScrollToTop.jsx';
import HomePage from '@/pages/HomePage.jsx';
import NotesPage from '@/pages/NotesPage.jsx';
import SystemsPage from '@/pages/SystemsPage.jsx';
import SnippetsPage from '@/pages/SnippetsPage.jsx';
import ProjectsPage from '@/pages/ProjectsPage.jsx';
import StackPage from '@/pages/StackPage.jsx';
import AboutPage from '@/pages/AboutPage.jsx';

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/notes" element={<NotesPage />} />
        <Route path="/systems" element={<SystemsPage />} />
        <Route path="/snippets" element={<SnippetsPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/stack" element={<StackPage />} />
        <Route path="/about" element={<AboutPage />} />
      </Routes>
    </BrowserRouter>
  );
}
