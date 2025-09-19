import React, { useState } from 'react'
import { Wand2, Upload, FileText, CheckCircle, AlertCircle, TrendingUp } from 'lucide-react'
import { useUser } from '../context/UserContext'

const AnalyzerPage = () => {
  const [emailContent, setEmailContent] = useState('')
  const [subjectLine, setSubjectLine] = useState('')
  const [analyzing, setAnalyzing] = useState(false)
  const [analysis, setAnalysis] = useState(null)
  const { hasAccess, subscriptionTier, upgradeSubscription } = useUser()

  const analyzeEmail = async () => {
    if (!hasAccess('analyzer')) {
      upgradeSubscription('pro')
      return
    }

    setAnalyzing(true)
    
    // Simulate AI analysis
    setTimeout(() => {
      const mockAnalysis = {
        overallScore: 78,
        subjectLineScore: 85,
        contentScore: 75,
        ctaScore: 70,
        improvements: [
          {
            type: 'success',
            title: 'Strong Subject Line',
            description: 'Your subject line is compelling and includes urgency'
          },
          {
            type: 'warning',
            title: 'CTA Could Be Stronger',
            description: 'Consider using more action-oriented language like "Get Started Now" instead of "Learn More"'
          },
          {
            type: 'error',
            title: 'Mobile Optimization',
            description: 'Content may be too wide for mobile screens. Consider shorter paragraphs.'
          }
        ],
        suggestions: [
          'Add personalization tokens like {firstName}',
          'Include social proof or testimonials',
          'Test with a shorter subject line variation',
          'Add a sense of urgency or scarcity'
        ]
      }
      
      setAnalysis(mockAnalysis)
      setAnalyzing(false)
    }, 2000)
  }

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-green-600'
    if (score >= 60) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getScoreBg = (score) => {
    if (score >= 80) return 'bg-green-100'
    if (score >= 60) return 'bg-yellow-100'
    return 'bg-red-100'
  }

  return (
    <div className="max-w-screen-lg mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary mb-4">
          AI Email Analyzer
        </h1>
        <p className="text-text-secondary">
          Get instant, data-driven insights to optimize your email performance.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <div className="space-y-6">
          <div className="card">
            <h2 className="text-xl font-semibold text-text-primary mb-4">
              Email Details
            </h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  Subject Line
                </label>
                <input
                  type="text"
                  value={subjectLine}
                  onChange={(e) => setSubjectLine(e.target.value)}
                  placeholder="Enter your email subject line..."
                  className="input-field"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  Email Content
                </label>
                <textarea
                  value={emailContent}
                  onChange={(e) => setEmailContent(e.target.value)}
                  placeholder="Paste your email content here..."
                  rows={12}
                  className="input-field resize-none"
                />
              </div>
              
              <button
                onClick={analyzeEmail}
                disabled={!subjectLine || !emailContent || analyzing}
                className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {analyzing ? (
                  <div className="flex items-center justify-center space-x-2">
                    <Wand2 className="h-5 w-5 animate-spin" />
                    <span>Analyzing...</span>
                  </div>
                ) : (
                  <div className="flex items-center justify-center space-x-2">
                    <Wand2 className="h-5 w-5" />
                    <span>Analyze Email</span>
                  </div>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Analysis Results */}
        <div className="space-y-6">
          {!hasAccess('analyzer') && (
            <div className="card border-2 border-accent">
              <div className="text-center">
                <Wand2 className="h-12 w-12 text-accent mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-text-primary mb-2">
                  Upgrade to Pro
                </h3>
                <p className="text-text-secondary mb-4">
                  Get AI-powered email analysis with detailed insights and suggestions.
                </p>
                <button
                  onClick={() => upgradeSubscription('pro')}
                  className="btn-primary"
                >
                  Upgrade Now - $19/mo
                </button>
              </div>
            </div>
          )}

          {analysis && (
            <div className="space-y-6 animate-slide-up">
              {/* Overall Score */}
              <div className="card">
                <div className="text-center">
                  <div className={`text-4xl font-bold mb-2 ${getScoreColor(analysis.overallScore)}`}>
                    {analysis.overallScore}%
                  </div>
                  <p className="text-text-secondary">Overall Email Score</p>
                </div>
              </div>

              {/* Detailed Scores */}
              <div className="card">
                <h3 className="text-lg font-semibold text-text-primary mb-4">
                  Detailed Breakdown
                </h3>
                <div className="space-y-3">
                  {[
                    { label: 'Subject Line', score: analysis.subjectLineScore },
                    { label: 'Content Quality', score: analysis.contentScore },
                    { label: 'Call-to-Action', score: analysis.ctaScore }
                  ].map((item) => (
                    <div key={item.label} className="flex items-center justify-between">
                      <span className="text-text-secondary">{item.label}</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-24 bg-gray-200 rounded-full h-2">
                          <div
                            className={`h-2 rounded-full ${
                              item.score >= 80 ? 'bg-green-500' :
                              item.score >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                            }`}
                            style={{ width: `${item.score}%` }}
                          />
                        </div>
                        <span className={`font-medium ${getScoreColor(item.score)}`}>
                          {item.score}%
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Improvements */}
              <div className="card">
                <h3 className="text-lg font-semibold text-text-primary mb-4">
                  Key Insights
                </h3>
                <div className="space-y-3">
                  {analysis.improvements.map((improvement, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      {improvement.type === 'success' && (
                        <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                      )}
                      {improvement.type === 'warning' && (
                        <AlertCircle className="h-5 w-5 text-yellow-500 mt-0.5" />
                      )}
                      {improvement.type === 'error' && (
                        <AlertCircle className="h-5 w-5 text-red-500 mt-0.5" />
                      )}
                      <div>
                        <h4 className="font-medium text-text-primary">
                          {improvement.title}
                        </h4>
                        <p className="text-sm text-text-secondary">
                          {improvement.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Suggestions */}
              <div className="card">
                <h3 className="text-lg font-semibold text-text-primary mb-4">
                  Optimization Suggestions
                </h3>
                <ul className="space-y-2">
                  {analysis.suggestions.map((suggestion, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <TrendingUp className="h-4 w-4 text-primary mt-1" />
                      <span className="text-text-secondary">{suggestion}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default AnalyzerPage