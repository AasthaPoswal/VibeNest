document.addEventListener('DOMContentLoaded', () => {
  const balloonContainer = document.querySelector('.balloon-container');
  const confettiContainer = document.querySelector('.confetti-container');
  const sparklerContainer = document.querySelector('.sparkler-container');
  const sparkleContainer = document.querySelector('.sparkle-container');

  // Balloon colors
  const balloonColors = [
    'bg-[#6B46C1]', 'bg-[#F6AD55]', 'bg-[#8E5CEA]', 
    'bg-[#EC4899]', 'bg-[#4B5563]', 'bg-[#FFD700]'
  ];

  // Confetti colors
  const confettiColors = [
    'bg-[#6B46C1]', 'bg-[#F6AD55]', 'bg-[#8E5CEA]', 
    'bg-[#EC4899]', 'bg-[#4B5563]', 'bg-[#FFD700]',
    'bg-[#EF4444]', 'bg-[#D8B4FE]'
  ];

  // Create balloons
  function createBalloons() {
    if (!balloonContainer) return;
    balloonContainer.innerHTML = '';
    for (let i = 0; i < 10; i++) {
      const balloon = document.createElement('div');
      const colorClass = balloonColors[Math.floor(Math.random() * balloonColors.length)];
      balloon.className = `balloon ${colorClass}`;
      balloon.style.left = `${Math.random() * 100}%`;
      balloon.style.animationDelay = `${Math.random() * 5}s`;
      balloon.style.animationDuration = `${8 + Math.random() * 7}s`;
      balloonContainer.appendChild(balloon);
    }
  }

  // Create confetti
  function createConfetti() {
    if (!confettiContainer) return;
    confettiContainer.innerHTML = '';
    for (let i = 0; i < 50; i++) {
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
  }

  // Create sparklers
  function createSparklers() {
    if (!sparklerContainer) return;
    for (let i = 0; i < 3; i++) {
      setTimeout(() => {
        const rect = sparklerContainer.getBoundingClientRect();
        const x = Math.random() * rect.width;
        const y = Math.random() * rect.height;
        for (let j = 0; j < 20; j++) {
          const sparkler = document.createElement('div');
          const angle = Math.random() * Math.PI * 2;
          const distance = 20 + Math.random() * 60;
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
  }

  // Create background sparkles
  function createBackgroundSparkles() {
    if (!sparkleContainer) return;
    sparkleContainer.innerHTML = '';
    for (let i = 0; i < 30; i++) {
      const sparkle = document.createElement('div');
      sparkle.className = 'sparkle';
      sparkle.style.left = `${Math.random() * 100}%`;
      sparkle.style.top = `${Math.random() * 100}%`;
      sparkle.style.animationDelay = `${Math.random() * 2}s`;
      sparkleContainer.appendChild(sparkle);
    }
  }

  // Initialize animations when match notice appears
  if (document.querySelector('.match-notice-wrapper')) {
    createBalloons();
    createConfetti();
    createSparklers();
    createBackgroundSparkles();
  }

  // Observe changes to re-trigger animations
  const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      if (mutation.addedNodes.length && document.querySelector('.match-notice-wrapper')) {
        createBalloons();
        createConfetti();
        createSparklers();
        createBackgroundSparkles();
      }
    });
  });

  observer.observe(document.body, { childList: true, subtree: true });
});