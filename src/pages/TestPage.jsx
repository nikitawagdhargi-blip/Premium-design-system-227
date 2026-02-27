import React, { useState, useEffect } from 'react';
import { Card } from '../components/Card';

const TestPage = () => {
  const [tests, setTests] = useState([
    { id: 1, name: 'JD required validation works', completed: false },
    { id: 2, name: 'Short JD warning appears', completed: false },
    { id: 3, name: 'Skill extraction works', completed: false },
    { id: 4, name: 'History persists after refresh', completed: false },
    { id: 5, name: 'Live score updates work', completed: false },
    { id: 6, name: 'Toggles persist after refresh', completed: false },
    { id: 7, name: 'Company intel renders correctly', completed: false },
    { id: 8, name: 'Round mapping changes based on company + skills', completed: false },
    { id: 9, name: 'Schema is consistent', completed: false },
    { id: 10, name: 'Validation works', completed: false }
  ]);

  // Load test state from localStorage
  useEffect(() => {
    const savedTests = localStorage.getItem('testStates');
    if (savedTests) {
      try {
        const parsed = JSON.parse(savedTests);
        setTests(parsed);
      } catch (error) {
        console.error('Error loading test states:', error);
      }
    }
  }, []);

  // Save test state to localStorage
  const updateTestState = (id, completed) => {
    const updatedTests = tests.map(test => 
      test.id === id ? { ...test, completed } : test
    );
    setTests(updatedTests);
    localStorage.setItem('testStates', JSON.stringify(updatedTests));
  };

  const allTestsPassed = tests.every(test => test.completed);

  return (
    <div className="min-h-screen bg-background">
      {/* Top Bar */}
      <div className="top-bar">
        <div className="text-xl font-bold">KodNest Premium Build System</div>
        <div className="text-sm text-gray-500">Step 4 / 4</div>
        <div className={`px-3 py-1 rounded-full text-sm ${
          allTestsPassed ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
        }`}>
          {allTestsPassed ? 'All Tests Passed' : 'Tests Pending'}
        </div>
      </div>

      {/* Context Header */}
      <div className="context-header">
        <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Test Checklist</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">Verify all functionality is working correctly</p>
      </div>

      {/* Main Content */}
      <div className="workspace-grid">
        <div className="primary-workspace">
          <Card>
            <h3 className="text-2xl font-semibold mb-6">Placement Readiness Platform Tests</h3>
            
            <div className="space-y-4">
              {tests.map((test) => (
                <div 
                  key={test.id} 
                  className={`flex items-center p-4 rounded-lg border ${
                    test.completed 
                      ? 'border-green-200 bg-green-50' 
                      : 'border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={test.completed}
                    onChange={(e) => updateTestState(test.id, e.target.checked)}
                    className="h-5 w-5 text-accent rounded focus:ring-accent focus:ring-offset-0"
                  />
                  <span className={`ml-4 ${test.completed ? 'text-green-800 line-through' : 'text-gray-700'}`}>
                    {test.name}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-8 p-6 bg-blue-50 rounded-lg">
              <h4 className="font-medium text-lg mb-3">Test Instructions</h4>
              <div className="space-y-3 text-sm text-gray-700">
                <div>
                  <strong>1. JD required validation:</strong> Leave JD field empty and submit - should show error.
                </div>
                <div>
                  <strong>2. Short JD warning:</strong> Enter less than 200 characters in JD field - should show warning.
                </div>
                <div>
                  <strong>3. Skill extraction:</strong> Paste a job description with tech keywords - verify skills are extracted.
                </div>
                <div>
                  <strong>4. History persistence:</strong> Run an analysis, refresh page, check if history is preserved.
                </div>
                <div>
                  <strong>5. Live score updates:</strong> Toggle skill confidence on results page - score should update.
                </div>
                <div>
                  <strong>6. Toggle persistence:</strong> Change skill confidence, refresh page - changes should persist.
                </div>
                <div>
                  <strong>7. Company intel:</strong> Enter company name - verify company intelligence block appears.
                </div>
                <div>
                  <strong>8. Round mapping:</strong> Change company/skills - verify round mapping adapts.
                </div>
                <div>
                  <strong>9. Schema consistency:</strong> Check localStorage for consistent data structure.
                </div>
                <div>
                  <strong>10. Validation:</strong> Test all input validations work as expected.
                </div>
              </div>
            </div>
          </Card>
        </div>

        <div className="secondary-panel">
          <Card>
            <h3 className="font-semibold mb-4">Test Summary</h3>
            <div className="space-y-4">
              <div className="p-4 bg-white rounded-lg border">
                <div className="text-3xl font-bold text-center mb-2">
                  {tests.filter(t => t.completed).length}/{tests.length}
                </div>
                <div className="text-center text-sm text-gray-600">Tests Completed</div>
              </div>
              
              <div className="p-4 bg-white rounded-lg border">
                <div className="text-lg font-semibold text-center mb-2">
                  {Math.round((tests.filter(t => t.completed).length / tests.length) * 100)}%
                </div>
                <div className="text-center text-sm text-gray-600">Completion Rate</div>
              </div>
            </div>
            
            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <h4 className="font-medium text-sm mb-2">Shipping Status</h4>
              <p className="text-xs text-gray-600">
                {!allTestsPassed 
                  ? 'All tests must be passed before shipping.' 
                  : 'All tests passed! Ready for deployment.'}
              </p>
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
              <span className="mr-3">{allTestsPassed ? '☑' : '□'}</span>
              <span className="text-sm">UI Built</span>
            </div>
            <div className="flex items-center">
              <span className="mr-3">{allTestsPassed ? '☑' : '□'}</span>
              <span className="text-sm">Logic Working</span>
            </div>
            <div className="flex items-center">
              <span className="mr-3">{allTestsPassed ? '☑' : '□'}</span>
              <span className="text-sm">Test Passed</span>
            </div>
            <div className="flex items-center">
              <span className="mr-3">{allTestsPassed ? '☑' : '□'}</span>
              <span className="text-sm">Deployed</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestPage;