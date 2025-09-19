import React, { useState } from 'react'
import { Target, Wand2, Copy, RefreshCw, TrendingUp } from 'lucide-react'
import { useUser } from '../context/UserContext'

const SubjectLinePage = () => {
  const [campaignGoal, setCampaignGoal] = useState('')
  const [campaignContext, setCampaignContext] = useState('')
  const [generating, setGenerating] = useState(false)
  const [subjectLines, setSubjectLines] = useState([])
  const { hasAccess, subscriptionTier, upgradeSubscription } = useUser()

  const campaignGoals = [
    'Increase Open Rates',
    'Drive Sales',
    'Re-engage Subscribers',
    'Promote New Product',
    'Event Registration',
    'Newsletter Engagement',
    'Cart Recovery',
    'Welcome Series'
  ]

  const generateSubjectLines = async () => {
    if (!hasAccess('analyzer')) {
      upgradeSubscription('pro')
      return
    }

    setGenerating(true)
    
    // Simulate AI generation
    setTimeout(() => {
      const mockSubjectLines = [
        {
          text: "🚨 Last chance: 50% off ends tonight",
          score: 92,
          reasoning: "High urgency with clear value proposition and emoji for visual appeal"
        },
        {
          text: "Don't miss out - Your exclusive 50% discount expires soon",
          score: 88,
          reasoning: "Personal touch with exclusivity and time pressure"
        },
        {
          text: "50% off everything - But only for the next 24 hours",
          score: 85,
          reasoning: "Clear offer with specific time constraint"
        },
        {
          text: "Your cart is waiting (+ 50% off inside)",
          score: 83,
          reasoning: "Personal reference with bonus offer hint"
        },
        {
          text: "Final hours: Half-price sale ends tonight",
          score: 80,
          reasoning: "Urgency with clear benefit statement"
        }
      ]
      
      setSubjectLines(mockSubjectLines)
      setGenerating(false)
    }, 2000)
  }

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text)
  }

  const getScoreColor = (score) => {
    if (score >= 85) return 'text-green-600'
    if (score >= 70) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getScoreBg = (score) => {
    if (score >= 85) return 'bg-green-100'
    if (score >= 70) return 'bg-yellow-100'
    return 'bg-red-100'
  }

  return (
    <div className="max-w-screen-lg mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary mb-4">
          Subject Line Optimizer
        </h1>
        <p className="text-text-secondary">
          Generate AI-powered subject line variations optimized for higher open rates.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <div className="space-y-6">
          <div className="card">
            <h2 className="text-xl font-semibold text-text-primary mb-4">
              Campaign Details
            </h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  Campaign Goal
                </label>
                <select
                  value={campaignGoal}
                  onChange={(e) => setCampaignGoal(e.target.value)}
                  className="input-field"
                >
                  <option value="">Select your goal...</option>
                  {campaignGoals.map((goal) => (
                    <option key={goal} value={goal}>
                      {goal}
                    </option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  Campaign Context
                </label>
                <textarea
                  value={campaignContext}
                  onChange={(e) => setCampaignContext(e.target.value)}
                  placeholder="Describe your email campaign... (e.g., 'Black Friday sale with 50% off all products, targeting returning customers')"
                  rows={4}
                  className="input-field resize-none"
                />
              </div>
              
              <button
                onClick={generateSubjectLines}
                disabled={!campaignGoal || !campaignContext || generating}
                className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {generating ? (
                  <div className="flex items-center justify-center space-x-2">
                    <Wand2 className="h-5 w-5 animate-spin" />
                    <span>Generating...</span>
                  </div>
                ) : (
                  <div className="flex items-center justify-center space-x-2">
                    <Target className="h-5 w-5" />
                    <span>Generate Subject Lines</span>
                  </div>
                )}
              </button>
            </div>
          </div>

          {!hasAccess('analyzer') && (
            <div className="card border-2 border-accent">
              <div className="text-center">
                <Target className="h-12 w-12 text-accent mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-text-primary mb-2">
                  Upgrade to Pro
                </h3>
                <p className="text-text-secondary mb-4">
                  Generate unlimited AI-powered subject line variations with detailed performance predictions.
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
        </div>

        {/* Results Section */}
        <div className="space-y-6">
          {subjectLines.length > 0 && (
            <div className="space-y-4 animate-slide-up">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-text-primary">
                  Generated Subject Lines
                </h3>
                <button
                  onClick={generateSubjectLines}
                  className="flex items-center space-x-2 text-primary hover:text-blue-700"
                >
                  <RefreshCw className="h-4 w-4" />
                  <span>Generate More</span>
                </button>
              </div>
              
              {subjectLines.map((subjectLine, index) => (
                <div key={index} className="card hover:shadow-lg transition-all duration-250">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <p className="font-medium text-text-primary mb-2">
                        {subjectLine.text}
                      </p>
                      <p className="text-sm text-text-secondary">
                        {subjectLine.reasoning}
                      </p>
                    </div>
                    <div className="flex items-center space-x-2 ml-4">
                      <div className={`px-2 py-1 rounded text-sm font-medium ${getScoreBg(subjectLine.score)} ${getScoreColor(subjectLine.score)}`}>
                        {subjectLine.score}%
                      </div>
                      <button
                        onClick={() => copyToClipboard(subjectLine.text)}
                        className="p-2 text-text-secondary hover:text-primary transition-colors"
                        title="Copy to clipboard"
                      >
                        <Copy className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4 text-xs text-text-secondary">
                    <div className="flex items-center space-x-1">
                      <TrendingUp className="h-3 w-3" />
                      <span>Expected open rate boost</span>
                    </div>
                  </div>
                </div>
              ))}
              
              <div className="card bg-blue-50 border-blue-200">
                <h4 className="font-semibold text-blue-900 mb-2">
                  💡 A/B Testing Tip
                </h4>
                <p className="text-sm text-blue-700">
                  Test your top 2-3 subject lines with small segments of your audience 
                  before sending to your full list for optimal results.
                </p>
              </div>
            </div>
          )}

          {subjectLines.length === 0 && campaignGoal && campaignContext && !generating && (
            <div className="card text-center">
              <Target className="h-12 w-12 text-text-secondary mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-text-primary mb-2">
                Ready to Generate
              </h3>
              <p className="text-text-secondary">
                Click "Generate Subject Lines" to get AI-powered variations.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default SubjectLinePage