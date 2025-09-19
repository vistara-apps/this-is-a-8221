import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { 
  Mail, 
  Search, 
  Wand2, 
  FileText, 
  Target, 
  Menu,
  X,
  User,
  Crown
} from 'lucide-react'
import { useUser } from '../context/UserContext'

const AppShell = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()
  const { user, subscriptionTier, login, logout, upgradeSubscription } = useUser()

  const navigation = [
    { name: 'Library', href: '/library', icon: Search },
    { name: 'AI Analyzer', href: '/analyzer', icon: Wand2 },
    { name: 'Templates', href: '/templates', icon: FileText },
    { name: 'Subject Lines', href: '/subject-lines', icon: Target },
  ]

  const handleAuth = () => {
    if (user) {
      logout()
    } else {
      login({ id: 1, email: 'demo@example.com', name: 'Demo User' })
    }
  }

  return (
    <div className="min-h-screen bg-bg">
      {/* Mobile sidebar */}
      <div className={`fixed inset-0 z-50 lg:hidden ${sidebarOpen ? 'block' : 'hidden'}`}>
        <div className="fixed inset-0 bg-black bg-opacity-25" onClick={() => setSidebarOpen(false)} />
        <div className="fixed inset-y-0 left-0 w-64 bg-surface shadow-xl">
          <div className="flex items-center justify-between p-4 border-b">
            <div className="flex items-center space-x-2">
              <Mail className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold text-text-primary">Spark Mail</span>
            </div>
            <button onClick={() => setSidebarOpen(false)}>
              <X className="h-6 w-6 text-text-secondary" />
            </button>
          </div>
          <nav className="p-4 space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                    location.pathname === item.href
                      ? 'bg-primary text-white'
                      : 'text-text-secondary hover:bg-gray-100'
                  }`}
                  onClick={() => setSidebarOpen(false)}
                >
                  <Icon className="h-5 w-5" />
                  <span>{item.name}</span>
                </Link>
              )
            })}
          </nav>
        </div>
      </div>

      {/* Desktop sidebar */}
      <div className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:w-64 lg:bg-surface lg:border-r lg:border-gray-200">
        <div className="flex items-center space-x-2 p-6 border-b">
          <Mail className="h-8 w-8 text-primary" />
          <span className="text-xl font-bold text-text-primary">Spark Mail</span>
        </div>
        <nav className="p-4 space-y-2">
          {navigation.map((item) => {
            const Icon = item.icon
            return (
              <Link
                key={item.name}
                to={item.href}
                className={`flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                  location.pathname === item.href
                    ? 'bg-primary text-white'
                    : 'text-text-secondary hover:bg-gray-100'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span>{item.name}</span>
              </Link>
            )
          })}
        </nav>
      </div>

      {/* Main content */}
      <div className="lg:pl-64">
        {/* Top bar */}
        <div className="bg-surface border-b border-gray-200 px-4 py-3 lg:px-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                className="lg:hidden"
                onClick={() => setSidebarOpen(true)}
              >
                <Menu className="h-6 w-6 text-text-secondary" />
              </button>
              <Link to="/" className="lg:hidden flex items-center space-x-2">
                <Mail className="h-6 w-6 text-primary" />
                <span className="font-bold text-text-primary">Spark Mail</span>
              </Link>
            </div>
            
            <div className="flex items-center space-x-4">
              {subscriptionTier !== 'premium' && (
                <button
                  onClick={() => upgradeSubscription('premium')}
                  className="flex items-center space-x-2 px-4 py-2 bg-accent text-white rounded-lg hover:opacity-90 transition-opacity"
                >
                  <Crown className="h-4 w-4" />
                  <span className="hidden sm:inline">Upgrade</span>
                </button>
              )}
              
              <div className="flex items-center space-x-2 text-sm">
                {subscriptionTier !== 'free' && (
                  <span className="px-2 py-1 bg-primary text-white rounded text-xs capitalize">
                    {subscriptionTier}
                  </span>
                )}
              </div>
              
              <button
                onClick={handleAuth}
                className="flex items-center space-x-2 px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <User className="h-4 w-4" />
                <span className="hidden sm:inline">
                  {user ? 'Logout' : 'Login'}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Page content */}
        <main className="p-4 lg:p-6">
          {children}
        </main>
      </div>
    </div>
  )
}

export default AppShell