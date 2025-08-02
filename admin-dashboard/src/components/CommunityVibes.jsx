import React, { useState } from 'react';
import './CommunityVibes.css';

const CommunityVibes = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedPoll, setSelectedPoll] = useState(null);
  const [pollSubmitted, setPollSubmitted] = useState(false);
  const [maintenanceRequest, setMaintenanceRequest] = useState({
    roomNumber: '',
    issue: ''
  });
  const [anonymousSuggestion, setAnonymousSuggestion] = useState('');

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const getDaysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (year, month) => new Date(year, month, 1).getDay();

  const changeMonth = (offset) => {
    const newDate = new Date(currentDate);
    newDate.setMonth(newDate.getMonth() + offset);
    setCurrentDate(newDate);
  };

  const renderCalendar = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const daysInMonth = getDaysInMonth(year, month);
    const firstDay = getFirstDayOfMonth(year, month);
    const calendarDays = [];

    // Empty cells for days before the first day of the month
    for (let i = 0; i < firstDay; i++) {
      calendarDays.push(<div key={`empty-${i}`} className="calendar-day empty"></div>);
    }

    // Special days for August 2025 (based on the image)
    const specialDays = {
      7: 'laundry-day',
      14: 'cleaning-day',
      21: 'deepclean-day',
      30: 'grocery-day',
      1: 'rent-day'
    };

    // Actual days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const className = specialDays[day] ? `calendar-day ${specialDays[day]}` : 'calendar-day';
      calendarDays.push(
        <div key={`day-${day}`} className={className}>
          {day}
          {specialDays[day] && <span className="day-emoji">{' '}</span>}
        </div>
      );
    }

    return calendarDays;
  };

  const handlePollSubmit = (e) => {
    e.preventDefault();
    if (selectedPoll) {
      alert(`Thanks for voting for: ${selectedPoll}`);
      setPollSubmitted(true);
    }
  };

  const handleMaintenanceSubmit = (e) => {
    e.preventDefault();
    alert(`Maintenance request submitted for Room ${maintenanceRequest.roomNumber}`);
    setMaintenanceRequest({ roomNumber: '', issue: '' });
  };

  const handleSuggestionSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your suggestion!');
    setAnonymousSuggestion('');
  };

  return (
    <div className="community-container">
      <header className="community-header">
        <h1 className="community-title">Community Vibes</h1>
        <p className="community-subtitle">August 2025</p>
      </header>

      <div className="content-wrapper">
        <section className="calendar-section">
          <div className="calendar-header">
            <button onClick={() => changeMonth(-1)} className="nav-button">❮</button>
            <h2 className="month-title">{months[currentDate.getMonth()]} {currentDate.getFullYear()}</h2>
            <button onClick={() => changeMonth(1)} className="nav-button">❯</button>
          </div>
          <div className="calendar-weekdays">
            {daysOfWeek.map(day => (
              <div key={day} className="weekday">{day}</div>
            ))}
          </div>
          <div className="calendar-days">
            {renderCalendar()}
          </div>
          <div className="legend">
            <div className="legend-item laundry">Laundry Day 💧</div>
            <div className="legend-item cleaning">Cleaning Day 🧹</div>
            <div className="legend-item deepclean">Deep Clean Day ✨</div>
            <div className="legend-item grocery">Grocery Shopping 🛒</div>
            <div className="legend-item rent">Rent Due 💸</div>
          </div>
        </section>

        <section className="poll-section">
          <div className="poll-card large-card">
            <div className="poll-header">
              <h2 className="poll-title">Community Poll</h2>
              <p className="poll-question">Which activity should we host this weekend?</p>
            </div>
            <form onSubmit={handlePollSubmit} className="poll-form">
              <div className="poll-options">
                <label className={`poll-option ${selectedPoll === 'Movie Night' ? 'selected' : ''}`}>
                  <input
                    type="radio"
                    name="poll"
                    value="Movie Night"
                    className="poll-input"
                    onChange={() => setSelectedPoll('Movie Night')}
                  />
                  <span className="custom-radio"></span>
                  <span className="option-text">Movie Night 🎬</span>
                </label>
                <label className={`poll-option ${selectedPoll === 'Cooking Together' ? 'selected' : ''}`}>
                  <input
                    type="radio"
                    name="poll"
                    value="Cooking Together"
                    className="poll-input"
                    onChange={() => setSelectedPoll('Cooking Together')}
                  />
                  <span className="custom-radio"></span>
                  <span className="option-text">Cooking Together 🍳</span>
                </label>
                <label className={`poll-option ${selectedPoll === 'Group Yoga' ? 'selected' : ''}`}>
                  <input
                    type="radio"
                    name="poll"
                    value="Group Yoga"
                    className="poll-input"
                    onChange={() => setSelectedPoll('Group Yoga')}
                  />
                  <span className="custom-radio"></span>
                  <span className="option-text">Group Yoga 🧘</span>
                </label>
              </div>
              <button type="submit" className="submit-button" disabled={!selectedPoll || pollSubmitted}>
                {pollSubmitted ? 'Vote Submitted' : 'Vote'}
              </button>
              {pollSubmitted && <p className="poll-result-message">The results will be declared at the end of the weekend</p>}
            </form>
          </div>
        </section>

        <section className="maintenance-section">
          <div className="framed-section">
            <h2><strong>Report a Maintenance Issue</strong></h2>
            <form onSubmit={handleMaintenanceSubmit} className="maintenance-form">
              <input
                type="text"
                placeholder="Your Room Number"
                value={maintenanceRequest.roomNumber}
                onChange={(e) => setMaintenanceRequest({ ...maintenanceRequest, roomNumber: e.target.value })}
                required
              />
              <textarea
                placeholder="Describe the issue (e.g., broken tap, power issue...)"
                value={maintenanceRequest.issue}
                onChange={(e) => setMaintenanceRequest({ ...maintenanceRequest, issue: e.target.value })}
                required
              />
              <button type="submit" className="submit-button">Submit</button>
            </form>
          </div>
        </section>

        <section className="reviews-section">
          <div className="framed-section">
            <h2><strong>Roommate Reviews</strong></h2>
            <div className="reviews-container">
              <div className="review">
                <h3>Neha Sharma</h3>
                <p>Really love how clean and positive the vibe is here. Our cleaning schedule keeps things super organized!</p>
              </div>
              <div className="review">
                <h3>Priya Yadav</h3>
                <p>Sharing laundry days and deep cleaning makes life so smooth. Best roommate community ever!</p>
              </div>
              <div className="review">
                <h3>Ritika Sen</h3>
                <p>The chat section helps us plan events and rent reminders. It feels like home.</p>
              </div>
              <div className="review">
                <h3>Anjali Mehta</h3>
                <p>Every weekend feels like a mini-festival here! Love the decoration and community spirit 😊</p>
              </div>
              <div className="review">
                <h3>Deepika Sinha</h3>
                <p>We even have group yoga evenings on the terrace. Makes city life less stressful!</p>
              </div>
            </div>
          </div>
        </section>

        <section className="suggestion-section">
          <div className="framed-section">
            <h2>Got an Idea? Share it Anonymously!</h2>
            <form onSubmit={handleSuggestionSubmit} className="suggestion-form">
              <textarea
                placeholder="Share your feedback or ideas..."
                value={anonymousSuggestion}
                onChange={(e) => setAnonymousSuggestion(e.target.value)}
                required
              />
              <button type="submit" className="submit-button">Submit Anonymously</button>
            </form>
          </div>
        </section>
      </div>
    </div>
  );
};

export default CommunityVibes;