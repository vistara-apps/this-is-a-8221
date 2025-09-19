import React, { useState } from 'react'
import { Heart, ExternalLink, Tag } from 'lucide-react'
import { useUser } from '../context/UserContext'

const EmailPreview = ({ campaign, onSave }) => {
  const [saved, setSaved] = useState(false)
  const { hasAccess } = useUser()

  const handleSave = () => {
    if (hasAccess('library-limited') || hasAccess('analyzer')) {
      setSaved(!saved)
      onSave?.(campaign)
    }
  }

  return (
    <div className="card group hover:shadow-lg transition-all duration-250 animate-fade-in">
      <div className="relative mb-4">
        <img
          src={campaign.previewImageUrl}
          alt={campaign.subjectLine}
          className="w-full h-48 object-cover rounded-lg"
        />
        <div className="absolute top-2 right-2">
          <button
            onClick={handleSave}
            className={`p-2 rounded-full transition-colors ${
              saved 
                ? 'bg-red-500 text-white' 
                : 'bg-white bg-opacity-80 text-text-secondary hover:text-red-500'
            }`}
          >
            <Heart className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} />
          </button>
        </div>
        <div className="absolute bottom-2 left-2">
          <span className={`px-2 py-1 rounded text-xs font-medium ${
            campaign.outcome === 'High Conversion' ? 'bg-green-100 text-green-800' :
            campaign.outcome === 'High Engagement' ? 'bg-blue-100 text-blue-800' :
            campaign.outcome === 'Low Churn' ? 'bg-purple-100 text-purple-800' :
            'bg-gray-100 text-gray-800'
          }`}>
            {campaign.outcome}
          </span>
        </div>
      </div>
      
      <div className="space-y-3">
        <h3 className="font-semibold text-text-primary line-clamp-2">
          {campaign.subjectLine}
        </h3>
        
        <div className="flex items-center justify-between text-sm text-text-secondary">
          <span>{campaign.category}</span>
          <span>{campaign.industry}</span>
        </div>
        
        <p className="text-sm text-text-secondary line-clamp-2">
          {campaign.analysisSummary}
        </p>
        
        <div className="flex flex-wrap gap-1">
          {campaign.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded"
            >
              <Tag className="h-3 w-3 mr-1" />
              {tag}
            </span>
          ))}
        </div>
        
        <div className="flex items-center justify-between pt-2 border-t">
          <span className="text-xs text-text-secondary">
            {new Date(campaign.createdAt).toLocaleDateString()}
          </span>
          <button className="flex items-center space-x-1 text-primary hover:text-blue-700 transition-colors">
            <ExternalLink className="h-4 w-4" />
            <span className="text-sm">View</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default EmailPreview