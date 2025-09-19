import React, { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import AppShell from './components/AppShell'
import HomePage from './pages/HomePage'
import LibraryPage from './pages/LibraryPage'
import AnalyzerPage from './pages/AnalyzerPage'
import TemplatesPage from './pages/TemplatesPage'
import SubjectLinePage from './pages/SubjectLinePage'
import { UserProvider } from './context/UserContext'

function App() {
  return (
    <UserProvider>
      <AppShell>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/library" element={<LibraryPage />} />
          <Route path="/analyzer" element={<AnalyzerPage />} />
          <Route path="/templates" element={<TemplatesPage />} />
          <Route path="/subject-lines" element={<SubjectLinePage />} />
        </Routes>
      </AppShell>
    </UserProvider>
  )
}

export default App