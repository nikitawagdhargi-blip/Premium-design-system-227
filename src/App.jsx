import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Results from './pages/Results';
import History from './pages/History';
import Layout from './components/Layout';
import TestPage from './pages/TestPage';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={
          <Layout>
            <Dashboard />
          </Layout>
        } />
        <Route path="/results" element={
          <Layout>
            <Results />
          </Layout>
        } />
        <Route path="/history" element={
          <Layout>
            <History />
          </Layout>
        } />
        <Route path="/prp/07-test" element={
          <Layout>
            <TestPage />
          </Layout>
        } />
      </Routes>
    </Router>
  );
};

export default App;