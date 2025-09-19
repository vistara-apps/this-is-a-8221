import React from 'react'
import { Link } from 'react-router-dom'
import { Mail, Sparkles, Target, FileText, Wand2, ArrowRight } from 'lucide-react'

const HomePage = () => {
  const features = [
    {
      icon: Mail,
      title: "Curated Email Library",
      description: "15,000+ real-world campaigns analyzed by AI",
      link: "/library"
    },
    {
      icon: Wand2,
      title: "AI Email Analyzer",
      description: "Get instant feedback on your campaigns",
      link: "/analyzer"
    },
    {
      icon: FileText,
      title: "Template Marketplace",
      description: "Professional templates with drag-and-drop editor",
      link: "/templates"
    },
    {
      icon: Target,
      title: "Subject Line Optimizer",
      description: "AI-powered subject line variations",
      link: "/subject-lines"
    }
  ]

  return (
    <div className="max-w-screen-xl mx-auto">
      {/* Hero Section */}
      <div className="text-center py-16 lg:py-24">
        <div className="flex items-center justify-center mb-6">
          <Sparkles className="h-12 w-12 text-accent mr-4" />
          <h1 className="text-4xl lg:text-6xl font-bold text-text-primary">
            Spark Mail
          </h1>
        </div>
        <p className="text-xl lg:text-2xl text-text-secondary mb-8 max-w-3xl mx-auto">
          Your AI-powered email campaign inspiration library. Discover proven strategies, 
          analyze your campaigns, and create better emails.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/library" className="btn-primary">
            Explore Library
          </Link>
          <Link to="/analyzer" className="btn-outline">
            Try AI Analyzer
          </Link>
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        {features.map((feature) => {
          const Icon = feature.icon
          return (
            <Link
              key={feature.title}
              to={feature.link}
              className="card group hover:shadow-lg transition-all duration-250 hover:-translate-y-1"
            >
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-primary bg-opacity-10 rounded-lg group-hover:bg-opacity-20 transition-all">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-text-primary mb-2 group-hover:text-primary transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-text-secondary mb-4">
                    {feature.description}
                  </p>
                  <div className="flex items-center text-primary group-hover:translate-x-1 transition-transform">
                    <span className="text-sm font-medium mr-2">Learn more</span>
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </div>
              </div>
            </Link>
          )
        })}
      </div>

      {/* Stats Section */}
      <div className="card bg-gradient-to-r from-primary to-blue-600 text-white">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div>
            <div className="text-3xl lg:text-4xl font-bold mb-2">15,000+</div>
            <div className="text-blue-100">Email Campaigns</div>
          </div>
          <div>
            <div className="text-3xl lg:text-4xl font-bold mb-2">50+</div>
            <div className="text-blue-100">Industries Covered</div>
          </div>
          <div>
            <div className="text-3xl lg:text-4xl font-bold mb-2">98%</div>
            <div className="text-blue-100">User Satisfaction</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HomePage