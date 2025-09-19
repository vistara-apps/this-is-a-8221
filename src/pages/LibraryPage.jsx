import React, { useState, useMemo } from 'react'
import SearchInput from '../components/SearchInput'
import FilterDropdown from '../components/FilterDropdown'
import EmailPreview from '../components/EmailPreview'
import { emailCampaigns, industryOptions, categoryOptions, outcomeOptions } from '../data/mockData'
import { useUser } from '../context/UserContext'
import { Crown } from 'lucide-react'

const LibraryPage = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedIndustry, setSelectedIndustry] = useState('All Industries')
  const [selectedCategory, setSelectedCategory] = useState('All Categories')
  const [selectedOutcome, setSelectedOutcome] = useState('All Outcomes')
  const { hasAccess, subscriptionTier, upgradeSubscription } = useUser()

  const filteredCampaigns = useMemo(() => {
    let filtered = emailCampaigns.filter(campaign => {
      const matchesSearch = campaign.subjectLine.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          campaign.analysisSummary.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesIndustry = selectedIndustry === 'All Industries' || campaign.industry === selectedIndustry
      const matchesCategory = selectedCategory === 'All Categories' || campaign.category === selectedCategory
      const matchesOutcome = selectedOutcome === 'All Outcomes' || campaign.outcome === selectedOutcome

      return matchesSearch && matchesIndustry && matchesCategory && matchesOutcome
    })

    // Limit results for free tier
    if (subscriptionTier === 'free') {
      filtered = filtered.slice(0, 3)
    }

    return filtered
  }, [searchTerm, selectedIndustry, selectedCategory, selectedOutcome, subscriptionTier])

  const handleSaveCampaign = (campaign) => {
    console.log('Saved campaign:', campaign.subjectLine)
  }

  return (
    <div className="max-w-screen-xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary mb-4">
          Email Campaign Library
        </h1>
        <p className="text-text-secondary">
          Discover high-performing email campaigns from top brands across industries.
        </p>
      </div>

      {/* Search and Filters */}
      <div className="card mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="lg:col-span-1">
            <SearchInput
              value={searchTerm}
              onChange={setSearchTerm}
              placeholder="Search campaigns..."
            />
          </div>
          <FilterDropdown
            label="Industry"
            value={selectedIndustry}
            onChange={setSelectedIndustry}
            options={industryOptions}
          />
          <FilterDropdown
            label="Category"
            value={selectedCategory}
            onChange={setSelectedCategory}
            options={categoryOptions}
          />
          <FilterDropdown
            label="Outcome"
            value={selectedOutcome}
            onChange={setSelectedOutcome}
            options={outcomeOptions}
          />
        </div>
      </div>

      {/* Results */}
      <div className="mb-6 flex items-center justify-between">
        <p className="text-text-secondary">
          Showing {filteredCampaigns.length} of {emailCampaigns.length} campaigns
          {subscriptionTier === 'free' && (
            <span className="text-accent font-medium ml-2">
              (Limited to 3 results - Upgrade for full access)
            </span>
          )}
        </p>
        {subscriptionTier === 'free' && (
          <button
            onClick={() => upgradeSubscription('pro')}
            className="flex items-center space-x-2 px-4 py-2 bg-accent text-white rounded-lg hover:opacity-90 transition-opacity"
          >
            <Crown className="h-4 w-4" />
            <span>Upgrade Now</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCampaigns.map((campaign) => (
          <EmailPreview
            key={campaign.id}
            campaign={campaign}
            onSave={handleSaveCampaign}
          />
        ))}
      </div>

      {filteredCampaigns.length === 0 && (
        <div className="text-center py-12">
          <p className="text-text-secondary">
            No campaigns found matching your criteria.
          </p>
        </div>
      )}
    </div>
  )
}

export default LibraryPage