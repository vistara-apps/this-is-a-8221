import React, { createContext, useContext, useState } from 'react'

const UserContext = createContext()

export const useUser = () => {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return context
}

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [subscriptionTier, setSubscriptionTier] = useState('free') // free, pro, premium

  const login = (userData) => {
    setUser(userData)
  }

  const logout = () => {
    setUser(null)
  }

  const upgradeSubscription = (tier) => {
    setSubscriptionTier(tier)
  }

  const hasAccess = (feature) => {
    if (subscriptionTier === 'premium') return true
    if (subscriptionTier === 'pro' && feature !== 'templates') return true
    if (subscriptionTier === 'free' && feature === 'library-limited') return true
    return false
  }

  return (
    <UserContext.Provider value={{
      user,
      subscriptionTier,
      login,
      logout,
      upgradeSubscription,
      hasAccess
    }}>
      {children}
    </UserContext.Provider>
  )
}