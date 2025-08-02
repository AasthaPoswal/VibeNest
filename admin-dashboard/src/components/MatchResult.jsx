import React, { useState, useEffect, useRef } from 'react';
import './UserDashboard.css';
import { useNavigate } from 'react-router-dom';


const MatchResult = ({ onLogout, onReturn, onLogin, onNavigate, matchData, userEmail, userName })=> {
  const [profile, setProfile] = useState({ name: '', description: '', email: '', profilePicture: '' });
  const [matchNotice, setMatchNotice] = useState(null);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editDescription, setEditDescription] = useState('');
  const [editProfilePicture, setEditProfilePicture] = useState(null);
  const [editError, setEditError] = useState('');
  const [glowEffect, setGlowEffect] = useState(false);
  const balloonContainerRef = useRef(null);
  const confettiContainerRef = useRef(null);
  const sparklerContainerRef = useRef(null);
  const sparkleContainerRef = useRef(null);
  const navigate = useNavigate();
  
  // Debug props
  useEffect(() => {
    console.log("MatchResult props:", { userEmail, userName });
  }, [userEmail, userName]);

  // === Inject Omnidim Chatbot Script ===
  useEffect(() => {
    const scriptId = 'omnidimension-web-widget';
    if (!document.getElementById(scriptId)) {
      const script = document.createElement('script');
      script.id = scriptId;
      script.src = 'https://backend.omnidim.io/web_widget.js?secret_key=31c571e7efbd71cf06908aa05eebc9da';
      script.async = true;
      document.body.appendChild(script);

      return () => {
        const loadedScript = document.getElementById(scriptId);
        if (loadedScript && loadedScript.parentNode) {
          loadedScript.parentNode.removeChild(loadedScript);
        }
      };
    }
  }, []);

  useEffect(() => {
    // Fetch initial profile data
    const fetchProfile = async () => {
      try {
        const response = await fetch(`http://localhost:5000/fetch-user-profile?email=${encodeURIComponent(userEmail)}`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
          credentials: 'include', // Ensure cookies are sent
        });
        const data = await response.json();
        console.log("fetch-user-profile response:", data); // Debug profile fetch
        if (response.ok) {
          setProfile({
            name: userName || 'Unknown User',
            description: data.description || 'I am a night owl who loves a clean space!',
            email: userEmail || 'N/A',
            profilePicture: data.profile_picture ? `http://localhost:5000${data.profile_picture}` : 'https://via.placeholder.com/50',
          });
          setEditDescription(data.description || 'I am a night owl who loves a clean space!');
        } else {
          console.error('Error fetching profile:', data.error);
          setProfile({
            name: userName || 'Unknown User',
            description: 'I am a night owl who loves a clean space!',
            email: userEmail || 'N/A',
            profilePicture: 'https://via.placeholder.com/50',
          });
          setEditDescription('I am a night owl who loves a clean space!');
        }
      } catch (error) {
        console.error('Fetch error:', error);
        setProfile({
          name: userName || 'Unknown User',
          description: 'I am a night owl who loves a clean space!',
          email: userEmail || 'N/A',
          profilePicture: 'https://via.placeholder.com/50',
        });
        setEditDescription('I am a night owl who loves a clean space!');
      }
    };

    if (userEmail) {
      fetchProfile();
    } else {
      setProfile({
        name: userName || 'Unknown User',
        description: 'I am a night owl who loves a clean space!',
        email: 'N/A',
        profilePicture: 'https://via.placeholder.com/50',
      });
      setEditDescription('I am a night owl who loves a clean space!');
    }

    // Set match notice if available
    if (matchData) {
      setMatchNotice(matchData);
    }
  }, [matchData, userEmail, userName]);

  // Animation logic (unchanged)
  useEffect(() => {
    if (!matchNotice) return;

    const balloonContainer = balloonContainerRef.current;
    const confettiContainer = confettiContainerRef.current;
    const sparklerContainer = sparklerContainerRef.current;
    const sparkleContainer = sparkleContainerRef.current;

    const balloonColors = [
      'bg-[#6B46C1]', 'bg-[#F6AD55]', 'bg-[#8E5CEA]', 
      'bg-[#EC4899]', 'bg-[#4B5563]', 'bg-[#FFD700]'
    ];
    const confettiColors = [
      'bg-[#6B46C1]', 'bg-[#F6AD55]', 'bg-[#8E5CEA]', 
      'bg-[#EC4899]', 'bg-[#4B5563]', 'bg-[#FFD700]',
      'bg-[#EF4444]', 'bg-[#D8B4FE]'
    ];

    const createBalloons = () => {
      if (!balloonContainer) return;
      balloonContainer.innerHTML = '';
      for (let i = 0; i < 15; i++) {
        const balloon = document.createElement('div');
        const colorClass = balloonColors[Math.floor(Math.random() * balloonColors.length)];
        balloon.className = `balloon ${colorClass}`;
        balloon.style.left = `${Math.random() * 100}%`;
        balloon.style.animationDelay = `${Math.random() * 5}s`;
        balloon.style.animationDuration = `${8 + Math.random() * 7}s`;
        balloonContainer.appendChild(balloon);
      }
    };

    const createConfetti = () => {
      if (!confettiContainer) return;
      confettiContainer.innerHTML = '';
      for (let i = 0; i < 100; i++) {
        const confetti = document.createElement('div');
        const colorClass = confettiColors[Math.floor(Math.random() * confettiColors.length)];
        confetti.className = `confetti ${colorClass}`;
        confetti.style.left = `${Math.random() * 100}%`;
        confetti.style.top = `${Math.random() * 20}%`;
        confetti.style.animationDelay = `${Math.random() * 3}s`;
        confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
        if (Math.random() > 0.5) {
          confetti.style.borderRadius = '50%';
        } else {
          confetti.style.width = `${5 + Math.random() * 10}px`;
          confetti.style.height = `${5 + Math.random() * 10}px`;
        }
        confettiContainer.appendChild(confetti);
      }
    };

    const createSparklers = () => {
      if (!sparklerContainer) return;
      for (let i = 0; i < 5; i++) {
        setTimeout(() => {
          const rect = sparklerContainer.getBoundingClientRect();
          const x = Math.random() * rect.width;
          const y = Math.random() * rect.height;
          for (let j = 0; j < 30; j++) {
            const sparkler = document.createElement('div');
            const angle = Math.random() * Math.PI * 2;
            const distance = 20 + Math.random() * 80;
            const tx = Math.cos(angle) * distance;
            const ty = Math.sin(angle) * distance;
            const hue = Math.floor(Math.random() * 360);
            sparkler.className = 'sparkler';
            sparkler.style.backgroundColor = `hsl(${hue}, 100%, 70%)`;
            sparkler.style.left = `${x}px`;
            sparkler.style.top = `${y}px`;
            sparkler.style.setProperty('--tx', `${tx}px`);
            sparkler.style.setProperty('--ty', `${ty}px`);
            sparkler.style.animationDuration = `${0.5 + Math.random() * 0.5}s`;
            sparklerContainer.appendChild(sparkler);
            setTimeout(() => {
              sparklerContainer.removeChild(sparkler);
            }, 1000);
          }
        }, i * 300);
      }
    };

    const createBackgroundSparkles = () => {
      if (!sparkleContainer) return;
      sparkleContainer.innerHTML = '';
      for (let i = 0; i < 50; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.style.left = `${Math.random() * 100}%`;
        sparkle.style.top = `${Math.random() * 100}%`;
        sparkle.style.animationDelay = `${Math.random() * 2}s`;
        sparkleContainer.appendChild(sparkle);
      }
    };

    createBalloons();
    createConfetti();
    createSparklers();
    createBackgroundSparkles();

    return () => {
      if (balloonContainer) balloonContainer.innerHTML = '';
      if (confettiContainer) confettiContainer.innerHTML = '';
      if (sparklerContainer) sparklerContainer.innerHTML = '';
      if (sparkleContainer) sparkleContainer.innerHTML = '';
    };
  }, [matchNotice]);

  const handleEditProfile = () => {
    setShowEditModal(true);
  };

  const handleSaveProfile = async () => {
    if (!editDescription && !editProfilePicture) {
      setEditError('Please provide a description or profile picture.');
      return;
    }

    const formData = new FormData();
    formData.append('email', userEmail);
    if (editDescription) {
      formData.append('description', editDescription);
    }
    if (editProfilePicture) {
      formData.append('profile_picture', editProfilePicture);
    }

    try {
      const response = await fetch('http://localhost:5000/update-profile', {
        method: 'POST',
        body: formData,
        credentials: 'include', // Ensure cookies are sent
      });
      const data = await response.json();
      console.log("update-profile response:", data); // Debug update response
      if (response.ok) {
        setProfile({
          ...profile,
          description: data.description || profile.description,
          profilePicture: data.profile_picture ? `http://localhost:5000${data.profile_picture}` : profile.profilePicture,
        });
        setShowEditModal(false);
        setEditError('');
        alert('Profile updated successfully!');
      } else {
        console.error('Update-profile error:', data.error);
        setEditError(data.error || 'Failed to update profile.');
      }
    } catch (error) {
      console.error('Update-profile fetch error:', error);
      setEditError('An error occurred while updating the profile: ' + error.message);
    }
  };

  const handleCancelEdit = () => {
    setShowEditModal(false);
    setEditError('');
    setEditProfilePicture(null);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && ['image/png', 'image/jpeg', 'image/jpg'].includes(file.type)) {
      setEditProfilePicture(file);
      setEditError('');
    } else {
      setEditError('Please upload a valid image file (PNG, JPG, JPEG).');
    }
  };

  const handleLogout = () => {
    setShowLogoutModal(true);
  };

  const handleConfirmLogout = () => {
    setShowLogoutModal(false);
    onLogout();
  };

  const handleCancelLogout = () => {
    setShowLogoutModal(false);
  };

  const handleSendMessage = (e) => {
    if (e.key === 'Enter' && e.target.value.trim() !== '') {
      e.target.value = '';
    }
  };

  const handleCommunityClick = () => {
  setGlowEffect(true);
  setTimeout(() => {
    setGlowEffect(false);
    onNavigate('communityvibes'); // ✅ Trigger the view change
  }, 300);
};


  return (
    <div className="container mx-auto p-4">
      <div className="chat-container flex rounded-lg overflow-hidden shadow-lg">
        {/* Left Side - Profile Section */}
        <div className="profile-section w-1/4 flex flex-col">
          <div className="p-6 flex flex-col items-center border-b border-gray-200 profile-gradient">
            <div className="avatar mb-4">
              <div className="w-32 h-32 rounded-full overflow-hidden bg-gray-200 border-4 border-white shadow-md">
                <img src={profile.profilePicture} alt="Profile" className="w-full h-full object-cover" onError={() => setProfile({ ...profile, profilePicture: 'https://via.placeholder.com/50' })} />
              </div>
              <div className="avatar-status"></div>
            </div>
            <h2 className="text-xl font-bold text-gray-800">{profile.name}</h2>
            <p className="text-sm text-gray-500">Online</p>
          </div>
          <div className="p-6 flex-grow">
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">Account Info</h3>
              <div className="space-y-3">
                <div className="flex items-center">
                  <svg className="w-5 h-5 text-secondary mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                  </svg>
                  <span className="text-gray-700">{profile.email}</span>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">About</h3>
              <p className="text-gray-700">{profile.description}</p>
            </div>
          </div>
          <div className="p-6 border-t border-gray-200">
            <button
              onClick={handleCommunityClick}
              className={`w-full py-2 px-4 mb-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium rounded-md transition-all flex items-center justify-center btn-hover ${glowEffect ? 'shadow-lg shadow-purple-500/50' : ''}`}
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
              </svg>
              Check Out the Community
            </button>
            <button onClick={handleEditProfile} className="w-full py-2 px-4 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium rounded-md transition-colors flex items-center justify-center btn-hover">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path>
              </svg>
              Edit Profile
            </button>
          </div>
        </div>
        {/* Right Side - Chat Section */}
        <div className="w-3/4 flex flex-col bg-white">
          <div className="p-4 flex items-center border-b border-gray-200 bg-white">
            <div className="flex items-center">
              <div className="relative mr-3">
                <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-200">
                  <svg className="w-full h-full text-gray-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd"></path>
                  </svg>
                </div>
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 border-2 border-white rounded-full"></div>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">Luna</h3>
                <p className="text-xs text-gray-500">Online</p>
              </div>
            </div>
            <div className="ml-auto">
              <button onClick={handleLogout} className="py-2 px-4 logout-gradient hover:opacity-90 text-white font-medium rounded-md transition-all flex items-center justify-center btn-hover">
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path>
                </svg>
                Logout
              </button>
            </div>
          </div>
          <div className="chat-messages p-4 flex-grow">
            <div className="space-y-4">
              <div className="flex items-end">
                <div className="flex flex-col space-y-2 text-sm max-w-xs mx-2 order-2 items-start">
                  <div className="message-bubble received px-4 py-2 rounded-lg inline-block shadow-sm">
                    Hi {profile.name}, looking forward to being roommates!
                  </div>
                </div>
                <div className="w-6 h-6 rounded-full overflow-hidden bg-gray-200 order-1">
                  <svg className="w-full h-full text-gray-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd"></path>
                  </svg>
                </div>
              </div>
              <div className="flex justify-center">
                <span className="text-xs text-gray-500 px-2 py-1 rounded-full bg-purple-50">10:15 AM</span>
              </div>
              <div className="flex items-end justify-end">
                <div className="flex flex-col space-y-2 text-sm max-w-xs mx-2 order-1 items-end">
                  <div className="message-bubble sent px-4 py-2 rounded-lg inline-block shadow-sm border border-purple-100">
                    Hi Luna, me too! Let's keep it clean! 😄
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="p-4 border-t border-gray-200 bg-white">
            <div className="flex items-center">
              <button className="p-2 rounded-full hover:bg-purple-50 transition-colors mr-2">
                <svg className="w-6 h-6 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </button>
              <button className="p-2 rounded-full hover:bg-purple-50 transition-colors mr-2">
                <svg className="w-6 h-6 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24  FACSIMILE24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"></path>
                </svg>
              </button>
              <div className="flex-grow">
                <input
                  type="text"
                  className="chat-input w-full px-4 py-2 rounded-full bg-purple-50 focus:bg-white border border-purple-100 focus:border-primary"
                  placeholder="Type a message..."
                  onKeyPress={handleSendMessage}
                />
              </div>
              <button className="p-2 ml-2 rounded-full gradient-bg hover:opacity-90 transition-opacity">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h14M12 5l7 7-7 7"></path>
                </svg>
              </button>
            </div>
          </div>
        </div>
        {/* Match Notice Popup */}
        {matchNotice && (
          <div className="match-notice-wrapper">
            <div className="match-notice popup-enter">
              <button
                onClick={() => setMatchNotice(null)}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-all duration-300 hover:rotate-90 z-20"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
              <div className="flex items-center mb-4 relative">
                <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-3 rounded-full">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
                    />
                  </svg>
                </div>
                <h3 className="ml-3 text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-pink-600">
                  New Match!
                </h3>
                <div className="ribbon absolute -top-10 left-1/4 bg-pink-500" style={{ animationDelay: '0.2s' }}></div>
                <div className="ribbon absolute -top-10 left-1/3 bg-purple-500" style={{ animationDelay: '0.5s' }}></div>
                <div className="ribbon absolute -top-10 left-2/3 bg-indigo-500" style={{ animationDelay: '0.8s' }}></div>
              </div>
              <div className="mb-5 relative">
                <p className="text-gray-700 text-center">
                  You are matched with {matchNotice.matchedWith} (Score: {matchNotice.score}%)<br />
                  Reason: {matchNotice.reason}
                </p>
                <div className="absolute -top-4 -left-2">
                  <svg width="30" height="40" viewBox="0 0 30 40" className="transform rotate-12">
                    <path
                      d="M15 5C20.5228 5 25 9.47715 25 15C25 20.5228 20.5228 25 15 25C9.47715 25 5 20.5228 5 15C5 9.47715 9.47715 5 15 5Z"
                      fill="#EC4899"
                    />
                    <path d="M15 25L15 35" stroke="#EC4899" strokeWidth="2" />
                  </svg>
                </div>
                <div className="absolute -top-6 -right-2">
                  <svg width="30" height="40" viewBox="0 0 30 40" className="transform -rotate-12">
                    <path
                      d="M15 5C20.5228 5 25 9.47715 25 15C25 20.5228 20.5228 25 15 25C9.47715 25 5 20.5228 5 15C5 9.47715 9.47715 5 15 5Z"
                      fill="#8B5CF6"
                    />
                    <path d="M15 25L15 35" stroke="#8B5CF6" strokeWidth="2" />
                  </svg>
                </div>
              </div>
              <div className="flex justify-center">
                <button
                  onClick={() => setMatchNotice(null)}
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors duration-300"
                >
                  Close
                </button>
              </div>
              <div className="sparkler-container absolute inset-0 pointer-events-none" ref={sparklerContainerRef}></div>
            </div>
            <div className="balloon-container fixed inset-0 pointer-events-none" ref={balloonContainerRef}></div>
            <div className="confetti-container fixed inset-0 pointer-events-none" ref={confettiContainerRef}></div>
            <div className="sparkle-container fixed inset-0 pointer-events-none" ref={sparkleContainerRef}></div>
          </div>
        )}
        {/* Edit Profile Modal */}
        {showEditModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 max-w-sm w-full mx-4 shadow-xl">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Edit Profile</h3>
              {editError && <p className="text-red-500 text-center mb-4">{editError}</p>}
              <div className="mb-4">
                <label className="block text-gray-7
                00 text-sm font-bold mb-2" htmlFor="description">
                  About
                </label>
                <textarea
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700"
                  id="description"
                  placeholder="Enter your description"
                  value={editDescription}
                  onChange={(e) => setEditDescription(e.target.value)}
                  rows="4"
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="profilePicture">
                  Profile Picture
                </label>
                <input
                  type="file"
                  id="profilePicture"
                  accept="image/png,image/jpeg,image/jpg"
                  onChange={handleFileChange}
                  className="w-full"
                />
              </div>
              <div className="flex justify-end space-x-3">
                <button
                  onClick={handleCancelEdit}
                  className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-md transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveProfile}
                  className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-md transition-colors"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        )}
        {/* Logout Confirmation Modal */}
        {showLogoutModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 max-w-sm w-full mx-4 shadow-xl">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Confirm Logout</h3>
              <p className="text-gray-600 mb-6">Are you sure you want to logout from your account?</p>
              <div className="flex justify-end space-x-3">
                <button
                  onClick={handleCancelLogout}
                  className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-md transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleConfirmLogout}
                  className="px-4 py-2 logout-gradient hover:opacity-90 text-white rounded-md transition-colors"
                >
                  Logout
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MatchResult;