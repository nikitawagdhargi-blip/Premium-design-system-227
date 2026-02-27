import React, { useState, useEffect } from 'react';
import { Card } from '../components/Card';
import { Copy, Download, CheckCircle, XCircle } from 'lucide-react';

const Results = () => {
  const [analysis, setAnalysis] = useState(null);
  const [skillConfidence, setSkillConfidence] = useState({});
  const [finalScore, setFinalScore] = useState(0);

  // Load analysis data from localStorage
  useEffect(() => {
    const storedAnalysis = localStorage.getItem('currentAnalysis');
    if (storedAnalysis) {
      const parsed = JSON.parse(storedAnalysis);
      
      // Perform skill extraction
      const extractedSkills = extractSkillsFromJD(parsed.jdText);
      
      // Calculate base readiness score
      const baseScore = calculateReadinessScore(parsed, extractedSkills);
      
      // Generate round mapping based on skills and company
      const roundMapping = generateRoundMapping(extractedSkills, parsed.company);
      
      // Generate checklist based on skills
      const checklist = generateChecklist(extractedSkills);
      
      // Generate 7-day plan
      const plan7Days = generate7DayPlan(extractedSkills);
      
      // Generate interview questions
      const questions = generateInterviewQuestions(extractedSkills);
      
      // Create analysis object with proper schema
      const analysisData = {
        id: Date.now(),
        createdAt: new Date().toISOString(),
        company: parsed.company || "",
        role: parsed.role || "",
        jdText: parsed.jdText,
        extractedSkills,
        roundMapping,
        checklist,
        plan7Days,
        questions,
        baseScore,
        skillConfidenceMap: {},
        finalScore: baseScore,
        updatedAt: new Date().toISOString()
      };
      
      setAnalysis(analysisData);
      setSkillConfidence({});
      setFinalScore(baseScore);
      
      // Save to history
      saveToHistory(analysisData);
    }
  }, []);

  // Skill extraction function
  const extractSkillsFromJD = (jdText) => {
    const coreCSKeywords = ['DSA', 'OOP', 'DBMS', 'OS', 'Networks', 'data structures', 'algorithms'];
    const languagesKeywords = ['Java', 'Python', 'JavaScript', 'TypeScript', 'C', 'C++', 'C#', 'Go'];
    const webKeywords = ['React', 'Next.js', 'Node.js', 'Express', 'REST', 'GraphQL'];
    const dataKeywords = ['SQL', 'MongoDB', 'PostgreSQL', 'MySQL', 'Redis'];
    const cloudKeywords = ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'CI/CD', 'Linux'];
    const testingKeywords = ['Selenium', 'Cypress', 'Playwright', 'JUnit', 'PyTest'];
    
    const text = jdText.toLowerCase();
    
    const extractedSkills = {
      coreCS: coreCSKeywords.filter(keyword => 
        text.includes(keyword.toLowerCase()) || 
        (keyword === 'data structures' && text.includes('data structure')) ||
        (keyword === 'algorithms' && text.includes('algorithm'))
      ),
      languages: languagesKeywords.filter(keyword => text.includes(keyword.toLowerCase())),
      web: webKeywords.filter(keyword => text.includes(keyword.toLowerCase())),
      data: dataKeywords.filter(keyword => text.includes(keyword.toLowerCase())),
      cloud: cloudKeywords.filter(keyword => text.includes(keyword.toLowerCase())),
      testing: testingKeywords.filter(keyword => text.includes(keyword.toLowerCase())),
      other: []
    };
    
    // If no skills detected, add general skills
    const totalSkills = Object.values(extractedSkills).flat().length;
    if (totalSkills === 0) {
      extractedSkills.other = ["Communication", "Problem solving", "Basic coding", "Projects"];
    }
    
    return extractedSkills;
  };

  // Readiness score calculation
  const calculateReadinessScore = (parsed, extractedSkills) => {
    let score = 35; // Base score
    
    // Add points for each category with skills
    const categoriesWithSkills = Object.values(extractedSkills).filter(arr => arr.length > 0);
    score += Math.min(categoriesWithSkills.length * 5, 30); // Max 30 points for categories
    
    // Add points for company
    if (parsed.company && parsed.company.trim() !== "") {
      score += 10;
    }
    
    // Add points for role
    if (parsed.role && parsed.role.trim() !== "") {
      score += 10;
    }
    
    // Add points for JD length
    if (parsed.jdText && parsed.jdText.length > 800) {
      score += 10;
    }
    
    return Math.min(score, 100); // Cap at 100
  };

  // Generate round mapping
  const generateRoundMapping = (extractedSkills, company) => {
    const hasDSA = extractedSkills.coreCS.some(skill => skill.toLowerCase().includes('dsa') || skill.toLowerCase().includes('data') || skill.toLowerCase().includes('algorithm'));
    const hasWeb = extractedSkills.web.length > 0;
    
    // Determine company size
    const knownLargeCompanies = ['Amazon', 'Google', 'Microsoft', 'Apple', 'Meta', 'Facebook', 'Netflix', 'Tesla', 'Uber', 'Lyft', 'Salesforce', 'Oracle', 'IBM', 'Infosys', 'TCS', 'Accenture'];
    const companySize = knownLargeCompanies.some(c => company && company.toLowerCase().includes(c.toLowerCase())) ? 'Enterprise' : 'Startup';
    
    if (companySize === 'Enterprise') {
      if (hasDSA) {
        return [
          {
            roundTitle: "Online Assessment",
            focusAreas: ["DSA", "Aptitude"],
            whyItMatters: "Initial screening round to evaluate basic problem-solving skills"
          },
          {
            roundTitle: "Technical Interview",
            focusAreas: ["DSA", "Core CS"],
            whyItMatters: "Deep dive into algorithmic and data structure knowledge"
          },
          {
            roundTitle: "Tech + Projects",
            focusAreas: ["Projects", "System Design"],
            whyItMatters: "Evaluate your project experience and system design skills"
          },
          {
            roundTitle: "HR Round",
            focusAreas: ["Communication", "Culture Fit"],
            whyItMatters: "Assess soft skills and alignment with company values"
          }
        ];
      } else {
        return [
          {
            roundTitle: "Online Assessment",
            focusAreas: ["Aptitude", "Basic CS"],
            whyItMatters: "Initial screening round to evaluate basic knowledge"
          },
          {
            roundTitle: "Technical Interview",
            focusAreas: ["Core CS", "Projects"],
            whyItMatters: "Deep dive into technical knowledge and project experience"
          },
          {
            roundTitle: "HR Round",
            focusAreas: ["Communication", "Culture Fit"],
            whyItMatters: "Assess soft skills and alignment with company values"
          }
        ];
      }
    } else {
      if (hasWeb) {
        return [
          {
            roundTitle: "Practical Coding",
            focusAreas: ["Stack Skills", "Problem Solving"],
            whyItMatters: "Evaluate your practical coding abilities"
          },
          {
            roundTitle: "System Discussion",
            focusAreas: ["Architecture", "Best Practices"],
            whyItMatters: "Assess your understanding of system design and best practices"
          },
          {
            roundTitle: "Culture Fit",
            focusAreas: ["Communication", "Teamwork"],
            whyItMatters: "Evaluate fit with team dynamics and company culture"
          }
        ];
      } else {
        return [
          {
            roundTitle: "Technical Screening",
            focusAreas: ["Core CS", "Problem Solving"],
            whyItMatters: "Evaluate fundamental technical knowledge and problem-solving"
          },
          {
            roundTitle: "Technical Deep Dive",
            focusAreas: ["Projects", "Experience"],
            whyItMatters: "Assess your project experience and depth of knowledge"
          },
          {
            roundTitle: "Final Interview",
            focusAreas: ["Communication", "Culture Fit"],
            whyItMatters: "Final assessment of soft skills and company alignment"
          }
        ];
      }
    }
  };

  // Generate checklist
  const generateChecklist = (extractedSkills) => {
    const hasDSA = extractedSkills.coreCS.some(skill => skill.toLowerCase().includes('dsa') || skill.toLowerCase().includes('data') || skill.toLowerCase().includes('algorithm'));
    const hasWeb = extractedSkills.web.length > 0;
    
    const checklist = [
      {
        roundTitle: "Round 1: Aptitude / Basics",
        items: [
          "Complete aptitude practice tests",
          "Review basic math and logic puzzles",
          "Practice time management skills",
          "Understand company culture and values",
          "Prepare introduction and background summary"
        ]
      }
    ];
    
    if (hasDSA) {
      checklist.push({
        roundTitle: "Round 2: DSA + Core CS",
        items: [
          "Master arrays, strings, and basic algorithms",
          "Understand time and space complexity",
          "Practice tree and graph problems",
          "Review OOP principles and design patterns",
          "Study database concepts and SQL"
        ]
      });
    }
    
    checklist.push({
      roundTitle: "Round 3: Tech interview (projects + stack)",
      items: [
        "Deep dive into your tech stack",
        "Prepare detailed explanations of projects",
        "Practice system design basics",
        "Review behavioral questions",
        "Prepare questions to ask the interviewer"
      ]
    });
    
    checklist.push({
      roundTitle: "Round 4: Managerial / HR",
      items: [
        "Practice common HR questions",
        "Prepare STAR method responses",
        "Research company and role thoroughly",
        "Plan thoughtful questions about team and role",
        "Discuss salary expectations appropriately"
      ]
    });
    
    return checklist;
  };

  // Generate 7-day plan
  const generate7DayPlan = (extractedSkills) => {
    const hasDSA = extractedSkills.coreCS.some(skill => skill.toLowerCase().includes('dsa') || skill.toLowerCase().includes('data') || skill.toLowerCase().includes('algorithm'));
    const hasWeb = extractedSkills.web.length > 0;
    
    const plan = [
      {
        day: "Day 1-2",
        focus: "Basics + Core CS",
        tasks: [
          "Review fundamental programming concepts",
          "Practice basic DSA problems",
          "Study OOP principles",
          "Work on time complexity problems"
        ]
      }
    ];
    
    if (hasDSA) {
      plan.push({
        day: "Day 3-4",
        focus: "DSA + Coding Practice",
        tasks: [
          "Focus on arrays and strings",
          "Practice tree and graph problems",
          "Solve dynamic programming questions",
          "Review sorting and searching algorithms"
        ]
      });
    } else {
      plan.push({
        day: "Day 3-4",
        focus: "Core CS + Fundamentals",
        tasks: [
          "Review database concepts",
          "Study system design basics",
          "Practice coding fundamentals",
          "Review networking concepts"
        ]
      });
    }
    
    plan.push(
      {
        day: "Day 5",
        focus: "Project + Resume Alignment",
        tasks: [
          "Review and practice explaining projects",
          "Align resume with job requirements",
          "Prepare technical deep-dives for each project",
          "Practice explaining challenges and solutions"
        ]
      },
      {
        day: "Day 6",
        focus: "Mock Interview Questions",
        tasks: [
          "Practice common technical questions",
          "Prepare behavioral responses",
          "Review system design basics",
          "Mock interview simulation"
        ]
      },
      {
        day: "Day 7",
        focus: "Revision + Weak Areas",
        tasks: [
          "Identify and address weak areas",
          "Review all concepts covered",
          "Practice final mock interview",
          "Prepare mental and physical readiness"
        ]
      }
    );
    
    // Adapt plan based on web skills
    if (hasWeb) {
      plan[2].tasks.push("Include frontend revision for React/Node skills");
    }
    
    return plan;
  };

  // Generate interview questions
  const generateInterviewQuestions = (extractedSkills) => {
    const questions = [];
    
    if (extractedSkills.data.some(d => d.toLowerCase().includes('sql'))) {
      questions.push("Explain indexing and when it helps.");
    }
    
    if (extractedSkills.web.some(w => w.toLowerCase().includes('react'))) {
      questions.push("Explain state management options.");
    }
    
    if (extractedSkills.coreCS.some(cs => cs.toLowerCase().includes('dsa') || cs.toLowerCase().includes('data') || cs.toLowerCase().includes('algorithm'))) {
      questions.push("How would you optimize search in sorted data?");
    }
    
    // Add more questions based on detected skills
    if (extractedSkills.cloud.some(c => c.toLowerCase().includes('aws') || c.toLowerCase().includes('azure') || c.toLowerCase().includes('gcp'))) {
      questions.push("Explain the benefits of cloud computing and different service models.");
    }
    
    if (extractedSkills.languages.some(l => l.toLowerCase().includes('java'))) {
      questions.push("Explain Java's garbage collection mechanism.");
    }
    
    if (extractedSkills.languages.some(l => l.toLowerCase().includes('python'))) {
      questions.push("Describe Python's GIL and its implications.");
    }
    
    // Add default questions if not enough generated
    while (questions.length < 10) {
      const defaultQuestions = [
        "Explain the difference between stack and queue data structures.",
        "Describe the SOLID principles in OOP.",
        "What is the difference between React props and state?",
        "How does garbage collection work in JavaScript?",
        "What are the differences between SQL and NoSQL databases?",
        "Explain the concept of closures in JavaScript.",
        "How would you handle scaling issues in a web application?",
        "Describe a challenging project and how you overcame obstacles.",
        "What is the difference between GET and POST methods?",
        "Explain the concept of microservices architecture."
      ];
      
      // Add questions that aren't already in our list
      const availableQuestions = defaultQuestions.filter(q => !questions.includes(q));
      if (availableQuestions.length > 0) {
        questions.push(availableQuestions[Math.min(questions.length, availableQuestions.length - 1)]);
      }
    }
    
    // Return exactly 10 questions
    return questions.slice(0, 10);
  };

  // Save to history
  const saveToHistory = (analysisData) => {
    try {
      const existingHistory = localStorage.getItem('analysisHistory');
      let history = [];
      if (existingHistory) {
        history = JSON.parse(existingHistory);
      }
      
      // Add the new analysis to history
      history.push(analysisData);
      
      // Keep only the most recent 50 entries
      if (history.length > 50) {
        history = history.slice(-50);
      }
      
      localStorage.setItem('analysisHistory', JSON.stringify(history));
    } catch (error) {
      console.error('Error saving to history:', error);
    }
  };

  // Update confidence for a skill
  const toggleSkillConfidence = (skill, currentStatus) => {
    const newStatus = currentStatus === 'know' ? 'practice' : 'know';
    const newConfidence = { ...skillConfidence, [skill]: newStatus };
    setSkillConfidence(newConfidence);

    // Calculate new score based on confidence
    let scoreAdjustment = 0;
    Object.entries(newConfidence).forEach(([_, status]) => {
      if (status === 'know') scoreAdjustment += 2;
      if (status === 'practice') scoreAdjustment -= 2;
    });

    const newScore = Math.max(0, Math.min(100, analysis.baseScore + scoreAdjustment));
    setFinalScore(newScore);

    // Update in localStorage
    if (analysis) {
      const updatedAnalysis = {
        ...analysis,
        skillConfidenceMap: newConfidence,
        finalScore: newScore,
        updatedAt: new Date().toISOString()
      };
      localStorage.setItem('currentAnalysis', JSON.stringify(updatedAnalysis));
      setAnalysis(updatedAnalysis);
    }
  };

  // Function to copy text to clipboard
  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  };

  // Function to download text as TXT file
  const downloadAsTxt = () => {
    if (!analysis) return;
    
    let content = '';
    content += '=== PLACEMENT PREPARATION ANALYSIS ===\n\n';
    content += `Company: ${analysis.company || 'Not specified'}\n`;
    content += `Role: ${analysis.role || 'Not specified'}\n\n`;
    
    content += 'KEY SKILLS EXTRACTED:\n';
    Object.entries(analysis.extractedSkills).forEach(([category, skills]) => {
      if (skills.length > 0) {
        content += `${category.toUpperCase()}: ${skills.join(', ')}\n`;
      }
    });
    content += '\n';
    
    content += 'ROUND-WISE CHECKLIST:\n';
    analysis.checklist.forEach(checklistItem => {
      content += `\n${checklistItem.roundTitle}:\n`;
      checklistItem.items.forEach(item => {
        content += `• ${item}\n`;
      });
    });
    content += '\n';
    
    content += '7-DAY PREPARATION PLAN:\n';
    analysis.plan7Days.forEach(dayPlan => {
      content += `\n${dayPlan.day}: ${dayPlan.focus}\n`;
      dayPlan.tasks.forEach(task => {
        content += `• ${task}\n`;
      });
    });
    content += '\n';
    
    content += 'LIKELY INTERVIEW QUESTIONS:\n';
    analysis.questions.forEach((question, index) => {
      content += `${index + 1}. ${question}\n`;
    });
    
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'placement-preparation-analysis.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!analysis) {
    return <div className="section-container text-center">Loading analysis...</div>;
  }

  // Combine all skills from all categories
  const allSkills = [];
  Object.values(analysis.extractedSkills).forEach(categorySkills => {
    allSkills.push(...categorySkills);
  });

  // Get top 3 weak skills (marked as 'practice')
  const weakSkills = allSkills.filter(skill => skillConfidence[skill] === 'practice').slice(0, 3);

  return (
    <div className="min-h-screen bg-background">
      {/* Top Bar */}
      <div className="top-bar">
        <div className="text-xl font-bold">KodNest Premium Build System</div>
        <div className="text-sm text-gray-500">Step 3 / 4</div>
        <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">Shipped</div>
      </div>

      {/* Context Header */}
      <div className="context-header">
        <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Analysis Results</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">Your personalized placement preparation plan</p>
      </div>

      {/* Main Content */}
      <div className="workspace-grid">
        <div className="primary-workspace">
          {/* Company Intel Block */}
          {analysis.company && (
            <Card className="mb-8">
              <h3 className="text-2xl font-semibold mb-4">Company Intelligence</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium mb-2">Company Details</h4>
                  <p className="text-gray-700"><span className="font-medium">Name:</span> {analysis.company}</p>
                  <p className="text-gray-700"><span className="font-medium">Industry:</span> Technology Services</p>
                  <p className="text-gray-700"><span className="font-medium">Size:</span> Mid-size (200-2000 employees)</p>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Typical Hiring Focus</h4>
                  <p className="text-gray-700">Practical problem solving with emphasis on stack depth and real-world application.</p>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-gray-200">
                <p className="text-sm text-gray-500 italic">Demo Mode: Company intel generated heuristically.</p>
              </div>
            </Card>
          )}

          {/* Round Mapping */}
          <Card className="mb-8">
            <h3 className="text-2xl font-semibold mb-4">Round Mapping</h3>
            <div className="space-y-4">
              {analysis.roundMapping.map((round, index) => (
                <div key={index} className="border-l-4 border-accent pl-4 py-2">
                  <h4 className="font-medium text-lg">{round.roundTitle}</h4>
                  <p className="text-gray-600 text-sm mt-1">Focus: {round.focusAreas.join(', ')}</p>
                  <p className="text-gray-700 text-sm mt-2"><span className="font-medium">Why this matters:</span> {round.whyItMatters}</p>
                </div>
              ))}
            </div>
          </Card>

          {/* Key Skills Extracted */}
          <Card className="mb-8">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-2xl font-semibold">Key Skills Extracted</h3>
              <div className="text-2xl font-bold text-accent">{finalScore}/100</div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Object.entries(analysis.extractedSkills).map(([category, skills]) => {
                if (skills.length === 0) return null;
                
                return (
                  <div key={category} className="mb-6">
                    <h4 className="font-medium mb-3 capitalize">{category.replace(/([A-Z])/g, ' $1').trim()}</h4>
                    <div className="space-y-2">
                      {skills.map((skill, idx) => (
                        <div 
                          key={idx} 
                          className={`confidence-toggle ${skillConfidence[skill] === 'know' ? 'selected' : ''}`}
                          onClick={() => toggleSkillConfidence(skill, skillConfidence[skill])}
                        >
                          {skillConfidence[skill] === 'know' ? (
                            <CheckCircle className="w-5 h-5 text-green-600" />
                          ) : (
                            <XCircle className="w-5 h-5 text-red-600" />
                          )}
                          <span className="font-medium">{skill}</span>
                          <span className="ml-auto text-sm text-gray-500">
                            {skillConfidence[skill] === 'know' ? 'I know this' : 'Need practice'}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>

          {/* 7-Day Plan */}
          <Card className="mb-8">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-2xl font-semibold">7-Day Preparation Plan</h3>
              <button 
                className="btn-secondary flex items-center space-x-2"
                onClick={() => {
                  let planText = '';
                  analysis.plan7Days.forEach(dayPlan => {
                    planText += `${dayPlan.day}: ${dayPlan.focus}\n`;
                    dayPlan.tasks.forEach(task => {
                      planText += `• ${task}\n`;
                    });
                    planText += '\n';
                  });
                  copyToClipboard(planText);
                }}
              >
                <Copy className="w-4 h-4" />
                <span>Copy Plan</span>
              </button>
            </div>
            
            <div className="space-y-6">
              {analysis.plan7Days.map((dayPlan, index) => (
                <div key={index} className="border-b border-gray-200 pb-6 last:border-0 last:pb-0">
                  <h4 className="font-medium text-lg mb-3">{dayPlan.day}: {dayPlan.focus}</h4>
                  <ul className="space-y-2">
                    {dayPlan.tasks.map((task, taskIndex) => (
                      <li key={taskIndex} className="flex items-start">
                        <span className="text-accent mr-2">•</span>
                        <span>{task}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Card>

          {/* Round Checklist */}
          <Card className="mb-8">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-2xl font-semibold">Round-Wise Checklist</h3>
              <button 
                className="btn-secondary flex items-center space-x-2"
                onClick={() => {
                  let checklistText = '';
                  analysis.checklist.forEach(checklistItem => {
                    checklistText += `${checklistItem.roundTitle}:\n`;
                    checklistItem.items.forEach(item => {
                      checklistText += `• ${item}\n`;
                    });
                    checklistText += '\n';
                  });
                  copyToClipboard(checklistText);
                }}
              >
                <Copy className="w-4 h-4" />
                <span>Copy Checklist</span>
              </button>
            </div>
            
            <div className="space-y-6">
              {analysis.checklist.map((checklistItem, index) => (
                <div key={index} className="border-b border-gray-200 pb-6 last:border-0 last:pb-0">
                  <h4 className="font-medium text-lg mb-3">{checklistItem.roundTitle}</h4>
                  <ul className="space-y-2">
                    {checklistItem.items.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-start">
                        <span className="text-accent mr-2">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Card>

          {/* Likely Interview Questions */}
          <Card className="mb-8">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-2xl font-semibold">Likely Interview Questions</h3>
              <button 
                className="btn-secondary flex items-center space-x-2"
                onClick={() => {
                  let questionsText = '';
                  analysis.questions.forEach((question, index) => {
                    questionsText += `${index + 1}. ${question}\n`;
                  });
                  copyToClipboard(questionsText);
                }}
              >
                <Copy className="w-4 h-4" />
                <span>Copy Questions</span>
              </button>
            </div>
            
            <ol className="space-y-3">
              {analysis.questions.map((question, index) => (
                <li key={index} className="flex">
                  <span className="font-medium text-accent mr-3">{index + 1}.</span>
                  <span>{question}</span>
                </li>
              ))}
            </ol>
          </Card>
        </div>

        <div className="secondary-panel">
          <Card>
            <h3 className="font-semibold mb-4">Export Tools</h3>
            <div className="space-y-3">
              <button 
                className="btn-primary w-full flex items-center justify-center space-x-2"
                onClick={downloadAsTxt}
              >
                <Download className="w-4 h-4" />
                <span>Download as TXT</span>
              </button>
            </div>
            
            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <h4 className="font-medium text-sm mb-2">Next Action</h4>
              {weakSkills.length > 0 ? (
                <div>
                  <p className="text-xs text-gray-600 mb-2">Top weak skills:</p>
                  <ul className="text-xs text-gray-600 space-y-1">
                    {weakSkills.map((skill, index) => (
                      <li key={index}>• {skill}</li>
                    ))}
                  </ul>
                  <button className="mt-3 btn-secondary text-xs w-full">Start Day 1 plan now</button>
                </div>
              ) : (
                <p className="text-xs text-gray-600">All skills look strong! Consider reviewing advanced topics.</p>
              )}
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

export default Results;