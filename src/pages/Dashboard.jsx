import React, { useState, useEffect } from 'react';
import { Card } from '../components/Card';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer } from 'recharts';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();
  
  // Load analysis data from localStorage to get the real score
  const [overallScore, setOverallScore] = useState(72);
  const [analysis, setAnalysis] = useState(null);
  
  useEffect(() => {
    const storedAnalysis = localStorage.getItem('currentAnalysis');
    if (storedAnalysis) {
      const parsed = JSON.parse(storedAnalysis);
      setAnalysis(parsed);
      
      // Process the analysis to generate results
      if (!parsed.processed) {
        // In a real app, this would trigger the analysis
        // For now, we'll simulate processing
        parsed.processed = true;
        localStorage.setItem('currentAnalysis', JSON.stringify(parsed));
      }
    }
  }, []);
  
  // Mock data for the dashboard components
  const [skillBreakdown] = useState([
    { subject: 'DSA', A: 75, fullMark: 100 },
    { subject: 'System Design', A: 60, fullMark: 100 },
    { subject: 'Communication', A: 80, fullMark: 100 },
    { subject: 'Resume', A: 85, fullMark: 100 },
    { subject: 'Aptitude', A: 70, fullMark: 100 },
  ]);

  const [lastTopic] = useState({
    name: 'Dynamic Programming',
    completed: 3,
    total: 10
  });
  const [weeklyGoals] = useState({
    solved: 12,
    target: 20
  });
  const [weekActivity] = useState([true, true, false, true, false, true, false]); // Mon-Sun
  const [upcomingAssessments] = useState([
    { title: 'DSA Mock Test', date: 'Tomorrow', time: '10:00 AM' },
    { title: 'System Design Review', date: 'Wed', time: '2:00 PM' },
    { title: 'HR Interview Prep', date: 'Friday', time: '11:00 AM' }
  ]);

  // Calculate progress percentage for the circle
  const progressPercentage = (overallScore / 100) * 270; // 270 degrees for 3/4 circle
  const circumference = 2 * Math.PI * 90; // radius of 90
  const strokeDashoffset = circumference - (progressPercentage / 360) * circumference;

  return (
    <div className="min-h-screen bg-background">
      {/* Context Header */}
      <div className="context-header">
        <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Dashboard Overview</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">Track your placement readiness progress</p>
      </div>

      {/* Main Content */}
      <div className="workspace-grid">
        <div className="primary-workspace">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Overall Readiness */}
            <Card className="text-center">
              <h3 className="text-xl font-semibold mb-6">Overall Readiness</h3>
              <div className="flex justify-center">
                <div className="relative w-48 h-48">
                  <svg width="200" height="200" viewBox="0 0 200 200" className="transform -rotate-90">
                    {/* Background circle */}
                    <circle
                      cx="100"
                      cy="100"
                      r="90"
                      stroke="#e5e7eb"
                      strokeWidth="12"
                      fill="none"
                    />
                    {/* Progress circle */}
                    <circle
                      cx="100"
                      cy="100"
                      r="90"
                      stroke="#8B0000"
                      strokeWidth="12"
                      fill="none"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      strokeDashoffset={strokeDashoffset}
                      className="transition-all duration-1000 ease-in-out"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-4xl font-bold">{overallScore}</span>
                    <span className="text-gray-500">/ 100</span>
                    <span className="text-sm text-gray-600 mt-1">Readiness Score</span>
                  </div>
                </div>
              </div>
            </Card>

            {/* Skill Breakdown */}
            <Card>
              <h3 className="text-xl font-semibold mb-6">Skill Breakdown</h3>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="80%" data={skillBreakdown}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="subject" />
                    <PolarRadiusAxis />
                    <Radar
                      name="Score"
                      dataKey="A"
                      stroke="#8B0000"
                      fill="#8B0000"
                      fillOpacity={0.3}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </Card>

            {/* Continue Practice */}
            <Card>
              <h3 className="text-xl font-semibold mb-4">Continue Practice</h3>
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium">{lastTopic.name}</h4>
                <span className="text-sm text-gray-500">{lastTopic.completed}/{lastTopic.total} completed</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
                <div
                  className="bg-accent h-2 rounded-full transition-all duration-300 ease-in-out"
                  style={{ width: `${(lastTopic.completed / lastTopic.total) * 100}%` }}
                ></div>
              </div>
              <button className="btn-primary w-full">Continue</button>
            </Card>

            {/* Weekly Goals */}
            <Card>
              <h3 className="text-xl font-semibold mb-4">Weekly Goals</h3>
              <div className="mb-4">
                <div className="flex justify-between mb-2">
                  <span>Problems Solved: {weeklyGoals.solved}/{weeklyGoals.target} this week</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-accent h-2 rounded-full transition-all duration-300 ease-in-out"
                    style={{ width: `${(weeklyGoals.solved / weeklyGoals.target) * 100}%` }}
                  ></div>
                </div>
              </div>
              <div className="flex justify-between mt-6">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => (
                  <div key={day} className="text-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-1 ${
                      weekActivity[index] ? 'bg-accent text-white' : 'bg-gray-200 text-gray-600'
                    }`}>
                      {day.charAt(0)}
                    </div>
                    <span className="text-xs">{day}</span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Upcoming Assessments */}
            <Card className="lg:col-span-2">
              <h3 className="text-xl font-semibold mb-6">Upcoming Assessments</h3>
              <div className="space-y-4">
                {upcomingAssessments.map((assessment, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <h4 className="font-medium">{assessment.title}</h4>
                      <p className="text-sm text-gray-600">{assessment.date}, {assessment.time}</p>
                    </div>
                    <button className="btn-secondary text-sm">View Details</button>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>

        <div className="secondary-panel">
          <Card>
            <h3 className="font-semibold mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button className="btn-primary w-full">Start New Analysis</button>
              <button className="btn-secondary w-full">View History</button>
              <button className="btn-secondary w-full">Export Report</button>
            </div>
            
            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <h4 className="font-medium text-sm mb-2">Next Steps</h4>
              <ul className="text-xs text-gray-600 space-y-1">
                <li>• Complete 2 more problems today</li>
                <li>• Review Dynamic Programming concepts</li>
                <li>• Prepare for tomorrow's mock test</li>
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

export default Dashboard;