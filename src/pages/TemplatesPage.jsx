import React, { useState } from 'react'
import { templates } from '../data/mockData'
import { useUser } from '../context/UserContext'
import { Crown, Eye, Download, Edit } from 'lucide-react'

const TemplatesPage = () => {
  const [selectedTemplate, setSelectedTemplate] = useState(null)
  const { hasAccess, subscriptionTier, upgradeSubscription } = useUser()

  const handlePreview = (template) => {
    setSelectedTemplate(template)
  }

  const handleDownload = (template) => {
    if (!hasAccess('templates')) {
      upgradeSubscription('premium')
      return
    }
    
    // Create downloadable HTML file
    const blob = new Blob([template.htmlContent], { type: 'text/html' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${template.name.toLowerCase().replace(/\s+/g, '-')}.html`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="max-w-screen-xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary mb-4">
          Template Marketplace
        </h1>
        <p className="text-text-secondary">
          Professional, mobile-responsive email templates for every occasion.
        </p>
      </div>

      {!hasAccess('templates') && (
        <div className="card border-2 border-accent mb-8">
          <div className="text-center">
            <Crown className="h-12 w-12 text-accent mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-text-primary mb-2">
              Premium Feature
            </h3>
            <p className="text-text-secondary mb-4">
              Access our complete template marketplace with premium subscription.
            </p>
            <button
              onClick={() => upgradeSubscription('premium')}
              className="btn-primary"
            >
              Upgrade to Premium - $49/mo
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Templates Grid */}
        <div className="lg:col-span-2">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {templates.map((template) => (
              <div key={template.id} className="card group hover:shadow-lg transition-all duration-250">
                <div className="relative mb-4">
                  <img
                    src={template.previewImageUrl}
                    alt={template.name}
                    className="w-full h-64 object-cover rounded-lg"
                  />
                  {!hasAccess('templates') && (
                    <div className="absolute inset-0 bg-black bg-opacity-50 rounded-lg flex items-center justify-center">
                      <Crown className="h-8 w-8 text-accent" />
                    </div>
                  )}
                </div>
                
                <h3 className="text-xl font-semibold text-text-primary mb-2">
                  {template.name}
                </h3>
                
                <p className="text-text-secondary mb-4">
                  {template.description}
                </p>
                
                <div className="flex flex-wrap gap-1 mb-4">
                  {template.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                
                <div className="flex space-x-2">
                  <button
                    onClick={() => handlePreview(template)}
                    className="btn-outline flex-1 flex items-center justify-center space-x-2"
                  >
                    <Eye className="h-4 w-4" />
                    <span>Preview</span>
                  </button>
                  <button
                    onClick={() => handleDownload(template)}
                    className={`flex-1 flex items-center justify-center space-x-2 ${
                      hasAccess('templates') ? 'btn-primary' : 'btn-secondary opacity-50'
                    }`}
                    disabled={!hasAccess('templates')}
                  >
                    <Download className="h-4 w-4" />
                    <span>Download</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Preview Panel */}
        <div className="lg:col-span-1">
          <div className="sticky top-6">
            {selectedTemplate ? (
              <div className="card">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-text-primary">
                    Preview: {selectedTemplate.name}
                  </h3>
                  <button
                    onClick={() => setSelectedTemplate(null)}
                    className="text-text-secondary hover:text-text-primary"
                  >
                    ×
                  </button>
                </div>
                
                <div className="border rounded-lg overflow-hidden bg-white">
                  <div 
                    dangerouslySetInnerHTML={{ __html: selectedTemplate.htmlContent }}
                    className="p-4 text-sm"
                  />
                </div>
                
                <div className="mt-4 space-y-2">
                  <button
                    onClick={() => handleDownload(selectedTemplate)}
                    className={`btn-primary w-full ${
                      !hasAccess('templates') ? 'opacity-50 cursor-not-allowed' : ''
                    }`}
                    disabled={!hasAccess('templates')}
                  >
                    Download Template
                  </button>
                  {hasAccess('templates') && (
                    <button className="btn-outline w-full flex items-center justify-center space-x-2">
                      <Edit className="h-4 w-4" />
                      <span>Customize</span>
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div className="card text-center">
                <Eye className="h-12 w-12 text-text-secondary mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-text-primary mb-2">
                  Template Preview
                </h3>
                <p className="text-text-secondary">
                  Click on any template to preview it here.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default TemplatesPage