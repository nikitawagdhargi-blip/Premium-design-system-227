import React, { useState, useEffect } from 'react';
import { Card } from '../components/Card';
import { Eye, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const History = () => {
  const [history, setHistory] = useState([]);
  const navigate = useNavigate();

  // Load history from localStorage
  useEffect(() => {
    const storedHistory = localStorage.getItem('analysisHistory');
    if (storedHistory) {
      try {
        const parsedHistory = JSON.parse(storedHistory);
        setHistory(Array.isArray(parsedHistory) ? parsedHistory : []);
      } catch (error) {
        console.error('Error loading history:', error);
        setHistory([]);
      }
    }
  }, []);

  // View a specific history entry
  const viewEntry = (entry) => {
    localStorage.setItem('currentAnalysis', JSON.stringify(entry));
    navigate('/results');
  };

  // Delete a history entry
  const deleteEntry = (id) => {
    const updatedHistory = history.filter(entry => entry.id !== id);
    localStorage.setItem('analysisHistory', JSON.stringify(updatedHistory));
    setHistory(updatedHistory);
  };

  // Clear all history
  const clearAllHistory = () => {
    if (window.confirm('Are you sure you want to clear all history?')) {
      localStorage.removeItem('analysisHistory');
      setHistory([]);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Top Bar */}
      <div className="top-bar">
        <div className="text-xl font-bold">KodNest Premium Build System</div>
        <div className="text-sm text-gray-500">Step 4 / 4</div>
        <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">Shipped</div>
      </div>

      {/* Context Header */}
      <div className="context-header">
        <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Analysis History</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">Review your previous placement preparation analyses</p>
      </div>

      {/* Main Content */}
      <div className="workspace-grid">
        <div className="primary-workspace">
          <Card>
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-semibold">Saved Analyses</h3>
              {history.length > 0 && (
                <button 
                  className="btn-secondary text-sm"
                  onClick={clearAllHistory}
                >
                  Clear All
                </button>
              )}
            </div>

            {history.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500 mb-4">No analysis history yet</p>
                <p className="text-sm text-gray-400">Your previous analyses will appear here after you run them</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4">Date</th>
                      <th className="text-left py-3 px-4">Company</th>
                      <th className="text-left py-3 px-4">Role</th>
                      <th className="text-left py-3 px-4">Score</th>
                      <th className="text-right py-3 px-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {history.map((entry) => (
                      <tr key={entry.id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3 px-4">
                          {new Date(entry.createdAt).toLocaleDateString()}
                        </td>
                        <td className="py-3 px-4">
                          {entry.company || <span className="text-gray-400">Not specified</span>}
                        </td>
                        <td className="py-3 px-4">
                          {entry.role || <span className="text-gray-400">Not specified</span>}
                        </td>
                        <td className="py-3 px-4">
                          <span className="font-medium">{entry.finalScore || entry.baseScore || 0}/100</span>
                        </td>
                        <td className="py-3 px-4 text-right">
                          <div className="flex justify-end space-x-2">
                            <button
                              className="p-2 text-gray-500 hover:text-accent hover:bg-gray-100 rounded-full"
                              onClick={() => viewEntry(entry)}
                              title="View details"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                            <button
                              className="p-2 text-gray-500 hover:text-red-600 hover:bg-gray-100 rounded-full"
                              onClick={() => deleteEntry(entry.id)}
                              title="Delete entry"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Card>
        </div>

        <div className="secondary-panel">
          <Card>
            <h3 className="font-semibold mb-4">About History</h3>
            <div className="space-y-4 text-sm text-gray-600">
              <p>All your placement preparation analyses are saved locally in your browser.</p>
              <p>You can review past analyses, compare your progress over time, and reuse successful strategies.</p>
              <p>Your data stays private and secure - nothing is sent to any servers.</p>
            </div>
            
            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <h4 className="font-medium text-sm mb-2">Tips</h4>
              <ul className="text-xs text-gray-600 space-y-1">
                <li>• Compare scores across different companies</li>
                <li>• Track your improvement over time</li>
                <li>• Revisit successful preparation plans</li>
              </ul>
            </div>
          </Card>
        </div>
      </div>

      {/* Proof Footer */}
      <div className="proof-footer">
        <div className="max-w-4xl mx-auto">
          <h3 className="font-semibold mb-3">Verification Checklist</h3>
          <div className="space-y-2">
            <div className="flex items-center">
              <span className="mr-3">☑</span>
              <span className="text-sm">UI Built</span>
            </div>
            <div className="flex items-center">
              <span className="mr-3">☑</span>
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

export default History;