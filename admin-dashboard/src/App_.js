
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import VibeNest from './components/VibeNest';
import Login from './components/Login';
import SignUp from './components/SignUp';
import Voice from './components/Voice';
import MatchResult from './components/MatchResult';
import AdDashboard from './components/AdDashboard';
import MatchResults from './components/MatchResults';
import RoomData from './components/RoomData';
import Quiz from './components/Quiz'; // ✅ Import Quiz component

function App() {
  const [currentView, setCurrentView] = useState('vibenest');
  const [matchData, setMatchData] = useState(null);
  const [userEmail, setUserEmail] = useState(null);
  const [userName, setUserName] = useState(null);

  const handleSurveyComplete = (matchResult) => {
    setMatchData(matchResult);
    setCurrentView('matchResult');
  };

  const handleSignIn = (view, email, name) => {
    console.log("App.js handleSignIn:", { view, email, name });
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
      </Routes>
    </Router>
  );
}

export default App;
