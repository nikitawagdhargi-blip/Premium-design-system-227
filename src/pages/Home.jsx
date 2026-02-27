import React, { useState } from 'react';
import { Code, Video, BarChart3 } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  const [jdText, setJdText] = useState('');
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Store the inputs in localStorage for the results page
    localStorage.setItem('currentAnalysis', JSON.stringify({
      company,
      role,
      jdText,
      createdAt: new Date().toISOString()
    }));
    window.location.href = '/dashboard';
  };

  const isShortJD = jdText.length > 0 && jdText.length < 200;

  return (
    <div className="min-h-screen bg-background">
      {/* Top Bar */}
      <div className="top-bar">
        <div className="text-xl font-bold">KodNest Premium Build System</div>
        <div className="text-sm text-gray-500">Step 1 / 4</div>
        <div className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm">Not Started</div>
      </div>

      {/* Context Header */}
      <div className="context-header">
        <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Ace Your Placement</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">Practice, assess, and prepare for your dream job</p>
      </div>

      {/* Main Content */}
      <div className="workspace-grid">
        <div className="primary-workspace">
          <div className="card max-w-4xl mx-auto">
            <form onSubmit={handleSubmit}>
              <div className="mb-6">
                <label className="block text-sm font-medium mb-2">Company Name (Optional)</label>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="input-field"
                  placeholder="e.g., Google, Microsoft, Amazon"
                />
              </div>
              
              <div className="mb-6">
                <label className="block text-sm font-medium mb-2">Job Role (Optional)</label>
                <input
                  type="text"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="input-field"
                  placeholder="e.g., Software Engineer, Frontend Developer"
                />
              </div>
              
              <div className="mb-6">
                <label className="block text-sm font-medium mb-2 required">Job Description *</label>
                <textarea
                  value={jdText}
                  onChange={(e) => setJdText(e.target.value)}
                  className="input-field min-h-[300px]"
                  placeholder="Paste the complete job description here..."
                  required
                />
                {isShortJD && (
                  <p className="mt-2 text-sm text-warning">
                    This JD is too short to analyze deeply. Paste full JD for better output.
                  </p>
                )}
              </div>
              
              <button type="submit" className="btn-primary w-full">
                Get Started
              </button>
            </form>
          </div>

          {/* Features Grid */}
          <div className="section-container">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="card text-center">
                <div className="flex justify-center mb-4">
                  <Code className="w-12 h-12 text-accent" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Practice Problems</h3>
                <p className="text-gray-600">Solve coding challenges and improve your problem-solving skills</p>
              </div>
              
              <div className="card text-center">
                <div className="flex justify-center mb-4">
                  <Video className="w-12 h-12 text-accent" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Mock Interviews</h3>
                <p className="text-gray-600">Simulate real interview scenarios with personalized feedback</p>
              </div>
              
              <div className="card text-center">
                <div className="flex justify-center mb-4">
                  <BarChart3 className="w-12 h-12 text-accent" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Track Progress</h3>
                <p className="text-gray-600">Monitor your improvement and identify areas for growth</p>
              </div>
            </div>
          </div>
        </div>

        <div className="secondary-panel">
          <div className="card sticky top-6">
            <h3 className="font-semibold mb-4">How It Works</h3>
            <ol className="list-decimal list-inside space-y-2 text-sm text-gray-600">
              <li>Paste job description</li>
              <li>Analyze required skills</li>
              <li>Get personalized plan</li>
              <li>Prepare systematically</li>
              <li>Track your readiness</li>
            </ol>
            
            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <h4 className="font-medium text-sm mb-2">Pro Tip</h4>
              <p className="text-xs text-gray-600">
                Include company name and role for more targeted preparation advice.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Proof Footer */}
      <div className="proof-footer">
        <div className="max-w-4xl mx-auto">
          <h3 className="font-semibold mb-3">Verification Checklist</h3>
          <div className="space-y-2">
            <div className="flex items-center">
              <span className="mr-3">□</span>
              <span className="text-sm">UI Built</span>
            </div>
            <div className="flex items-center">
              <span className="mr-3">□</span>
              <span className="text-sm">Logic Working</span>
            </div>
            <div className="flex items-center">
              <span className="mr-3">□</span>
              <span className="text-sm">Test Passed</span>
            </div>
            <div className="flex items-center">
              <span className="mr-3">□</span>
              <span className="text-sm">Deployed</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;