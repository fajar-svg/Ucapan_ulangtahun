document.addEventListener('DOMContentLoaded', function() {
  const giftPage = document.getElementById('gift-page');
  const birthdayPage = document.getElementById('birthday-page');
  const giftBox = document.getElementById('giftBox');
  const celebrationContainer = document.getElementById('celebration-container');
  
  // Create floating hearts background
  function createFloatingHearts() {
    const heartsContainer = document.querySelector('.hearts-bg');
    
    setInterval(() => {
      const heart = document.createElement('div');
      heart.className = 'floating-heart';
      heart.innerHTML = '💕';
      heart.style.left = Math.random() * 100 + '%';
      heart.style.animationDuration = (Math.random() * 3 + 2) + 's';
      heartsContainer.appendChild(heart);
      
      setTimeout(() => {
        heart.remove();
      }, 5000);
    }, 500);
  }
  
  // Create sparkles around gift
  function createSparkles() {
    const sparklesContainer = document.querySelector('.sparkles');
    
    setInterval(() => {
      const sparkle = document.createElement('div');
      sparkle.className = 'sparkle';
      sparkle.style.left = Math.random() * 100 + '%';
      sparkle.style.top = Math.random() * 100 + '%';
      sparkle.style.animationDelay = Math.random() * 2 + 's';
      sparklesContainer.appendChild(sparkle);
      
      setTimeout(() => {
        sparkle.remove();
      }, 2000);
    }, 300);
  }
  
  // Gift box click handler
  giftBox.addEventListener('click', function() {
    giftBox.classList.add('opening');
    
    setTimeout(() => {
      giftPage.classList.remove('active');
      birthdayPage.classList.add('active');
      createFloatingHearts();
    }, 800);
  });
  
  // Sticker click handlers
  const stickers = document.querySelectorAll('.sticker');
  stickers.forEach(sticker => {
    sticker.addEventListener('click', function() {
      createCelebration();
      
      // Add bounce animation
      this.style.animation = 'none';
      setTimeout(() => {
        this.style.animation = '';
      }, 10);
    });
  });
  
  // Create celebration effects (ribbons and love particles)
  function createCelebration() {
    // Create ribbons
    for (let i = 0; i < 50; i++) {
      setTimeout(() => {
        const ribbon = document.createElement('div');
        ribbon.className = 'ribbon';
        ribbon.style.left = Math.random() * 100 + '%';
        ribbon.style.animationDelay = Math.random() * 2 + 's';
        ribbon.style.animationDuration = (Math.random() * 2 + 2) + 's';
        celebrationContainer.appendChild(ribbon);
        
        setTimeout(() => {
          ribbon.remove();
        }, 4000);
      }, i * 50);
    }
    
    // Create love particles
    const loveEmojis = ['💖', '💕', '💗', '💝', '💘', '💞', '💓', '💟'];
    for (let i = 0; i < 30; i++) {
      setTimeout(() => {
        const love = document.createElement('div');
        love.className = 'love-particle';
        love.innerHTML = loveEmojis[Math.floor(Math.random() * loveEmojis.length)];
        love.style.left = Math.random() * 100 + '%';
        love.style.animationDelay = Math.random() * 1 + 's';
        love.style.animationDuration = (Math.random() * 2 + 2) + 's';
        celebrationContainer.appendChild(love);
        
        setTimeout(() => {
          love.remove();
        }, 4000);
      }, i * 100);
    }
  }
  
  // Song play handlers (simulated)
  const playButtons = document.querySelectorAll('.play-btn');
  playButtons.forEach(button => {
    button.addEventListener('click', function() {
      const songItem = this.parentElement;
      const songTitle = songItem.querySelector('.song-title').textContent;
      
      // Toggle play/pause
      if (this.textContent === '▶️') {
        this.textContent = '⏸️';
        this.style.background = '#4caf50';
        
        // Show playing message
        const playingMsg = document.createElement('div');
        playingMsg.style.cssText = `
          position: fixed;
          top: 20px;
          right: 20px;
          background: rgba(0,0,0,0.8);
          color: white;
          padding: 1rem;
          border-radius: 10px;
          z-index: 1001;
          font-size: 0.9rem;
        `;
        playingMsg.innerHTML = `🎵 Now playing: ${songTitle}`;
        document.body.appendChild(playingMsg);
        
        setTimeout(() => {
          playingMsg.remove();
        }, 3000);
        
        // Reset other buttons
        playButtons.forEach(otherBtn => {
          if (otherBtn !== this) {
            otherBtn.textContent = '▶️';
            otherBtn.style.background = '#e91e63';
          }
        });
        
      } else {
        this.textContent = '▶️';
        this.style.background = '#e91e63';
      }
    });
  });
  
  // Initialize sparkles
  createSparkles();
  
  // Add some romantic quotes that appear randomly
  const romanticQuotes = [
    "You are my today and all of my tomorrows 💕",
    "In a sea of people, my eyes will always search for you 👀💖",
    "You're not just my boyfriend, you're my best friend and soulmate 💫",
    "Every love song makes sense when I think of you 🎵💕",
    "You make my heart skip a beat every single day 💓"
  ];
  
  // Show random romantic quote every 10 seconds on birthday page
  setInterval(() => {
    if (birthdayPage.classList.contains('active')) {
      const quote = romanticQuotes[Math.floor(Math.random() * romanticQuotes.length)];
      const quoteElement = document.createElement('div');
      quoteElement.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: rgba(233, 30, 99, 0.9);
        color: white;
        padding: 1rem 2rem;
        border-radius: 25px;
        z-index: 1001;
        font-style: italic;
        max-width: 80%;
        text-align: center;
        animation: slideUp 0.5s ease-out;
      `;
      quoteElement.innerHTML = quote;
      
      // Add slideUp animation
      const style = document.createElement('style');
      style.textContent = `
        @keyframes slideUp {
          from {
            transform: translateX(-50%) translateY(100px);
            opacity: 0;
          }
          to {
            transform: translateX(-50%) translateY(0);
            opacity: 1;
          }
        }
      `;
      document.head.appendChild(style);
      
      document.body.appendChild(quoteElement);
      
      setTimeout(() => {
        quoteElement.style.animation = 'slideUp 0.5s ease-out reverse';
        setTimeout(() => {
          quoteElement.remove();
          style.remove();
        }, 500);
      }, 4000);
    }
  }, 10000);
});
