import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import LearningList from './components/LearningList';
import LearningForm from './components/LearningForm';
import DarkModeToggle from './components/DarkModeToggle';

export default function App() {
  return (
    <ThemeProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/skills" element={<LearningList type="skill" />} />
            <Route path="/projects" element={<LearningList type="project" />} />
            <Route path="/notes" element={<LearningList type="note" />} />
            <Route path="/add" element={<LearningForm />} />
            <Route path="/edit/:id" element={<LearningForm />} />
          </Routes>
        </Layout>
      </Router>
    </ThemeProvider>
  );
}
