import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext.jsx'
import Navbar from './components/Navbar.jsx'
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import Matches from './pages/Matches.jsx'
import MatchDetail from './pages/MatchDetail.jsx'
import SpecialBets from './pages/SpecialBets.jsx'
import Leaderboard from './pages/Leaderboard.jsx'
import Groups from './pages/Groups.jsx'
import Admin from './pages/Admin.jsx'
import Live from './pages/Live.jsx'

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/connexion" element={<Login />} />
              <Route path="/matchs" element={<Matches />} />
              <Route path="/match/:id" element={<MatchDetail />} />
              <Route path="/paris-speciaux" element={<SpecialBets />} />
              <Route path="/groupes" element={<Groups />} />
              <Route path="/classement" element={<Leaderboard />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="/live" element={<Live />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </AppProvider>
  )
}
