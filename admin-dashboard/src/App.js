import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import VibeNest from './components/VibeNest';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import Voice from './components/Voice';
import MatchResult from './components/MatchResult';
import Login from './components/Login';
import SignUp from './components/SignUp';
import AdDashboard from './components/AdDashboard';
import MatchResults from './components/MatchResults';
import RoomData from './components/RoomData';
import Quiz from './components/Quiz';
import CommunityVibes from './components/CommunityVibes';

function App() {
  const [currentView, setCurrentView] = useState('vibenest');
  const [matchData, setMatchData] = useState(null);
  const [userEmail, setUserEmail] = useState(null);
  const [userName, setUserName] = useState(null);
  const MatchPage = () => {
    const [matchData, setMatchData] = useState(null);

    useEffect(() => {
      const storedMatch = localStorage.getItem("match_result");
      if (storedMatch) {
        setMatchData(JSON.parse(storedMatch));
      }
    }, []);

    <Router>
  <Routes>
    <Route path="/quiz" element={<Quiz />} />

      {/* ✅ Add this inside the Routes */}
      <Route path="/match" element={
        <MatchResult
          matchData={matchData}
          userEmail={matchData?.user_email || "N/A"}
          userName={matchData?.user_name || "User"}
          onLogout={() => window.location.href = "/"}
          onReturn={() => window.location.href = "/voice"}
          onLogin={() => window.location.href = "/login"}
        />
      } />

      <Route path="/community" element={<CommunityVibes />} />

      {/* This should be the LAST route */}
      <Route path="*" element={renderView()} />
    </Routes>
  </Router>
  };

  const handleSurveyComplete = (matchResult) => {
    setMatchData(matchResult);
    setCurrentView('matchResult');
  };

  const handleSignIn = (view, email, name) => {
    console.log("App.js handleSignIn:", { view, email, name }); // Debug
    setUserEmail(email);
    setUserName(name || 'Unknown User');
    setCurrentView(view);
  };

  const renderView = () => {
    switch (currentView) {
      case 'vibenest':
        return (
          <VibeNest
            userEmail={userEmail}
            userName={userName}
            onNavigate={setCurrentView}
            onLogout={() => {
              setUserEmail(null);
              setUserName(null);
              setCurrentView('login');
            }}
            onSignIn={handleSignIn}
          />
        );
      case 'login':
        return <Login onSignIn={handleSignIn} onSignUp={() => setCurrentView('signup')} />;
      case 'signup':
        return <SignUp onLogin={() => setCurrentView('login')} />;
      case 'voice':
        return <Voice onSurveyComplete={handleSurveyComplete} onLogin={() => setCurrentView('login')} />;
      case 'matchResult':
        return (
          <MatchResult
            onReturn={() => setCurrentView('voice')}
            onLogin={() => setCurrentView('login')}
            onLogout={() => {
              setUserEmail(null);
              setUserName(null);
              setCurrentView('login');
            }}
            matchData={matchData}
            userEmail={userEmail}
            userName={userName}
          />
        );

       case 'communityvibes':
          return (
            <CommunityVibes
              onNavigate={setCurrentView} // 👈 Pass the correct handler
              userEmail={userEmail}
              userName={userName}
            />);
      case 'addashboard':
        return <AdDashboard />;
      case 'MatchResults':
        return (
          <div className="min-h-screen bg-white text-black p-4">
            <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
            <MatchResults />
            <RoomData />
          </div>
        );
      default:
        return <Login onSignIn={handleSignIn} onSignUp={() => setCurrentView('signup')} />;
    }
  };

  return (
    <Router>
      <Routes>
        <Route path="/quiz" element={<Quiz />} />
        <Route path="*" element={renderView()} />
        <Route
          path="/community"
          element={
            <CommunityVibes
              onNavigate={setCurrentView}
              userEmail={userEmail}
              userName={userName}
            />
          }
        />
      </Routes>
    </Router>
  );
}

export default App;