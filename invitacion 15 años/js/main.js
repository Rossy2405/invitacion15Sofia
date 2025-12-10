// ============================================
// Music Selection Screen Controller
// ============================================

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // Get DOM elements
    const musicSelectionScreen = document.getElementById('music-selection-screen');
    const mainLanding = document.getElementById('main-landing');
    const withMusicBtn = document.getElementById('with-music-btn');
    const withoutMusicBtn = document.getElementById('without-music-btn');
    const backgroundMusic = document.getElementById('background-music');
    
    // ============================================
    // Function: Transition to main landing page
    // ============================================
    function transitionToMain() {
        // Fade out the music selection screen
        musicSelectionScreen.classList.add('fade-out');
        
        // Show main landing page after fade-out starts
        setTimeout(function() {
            musicSelectionScreen.style.display = 'none';
            mainLanding.classList.remove('hidden');
            
            // Trigger fade-in animation
            setTimeout(function() {
                mainLanding.classList.add('fade-in');
            }, 50);
        }, 400); // Half of transition duration for smoother effect
    }
    
    // ============================================
    // Function: Start background music
    // ============================================
    function startBackgroundMusic() {
        // Play the audio
        backgroundMusic.play().catch(function(error) {
            // Handle autoplay restrictions
            console.log('Audio autoplay prevented. User interaction required.');
        });
    }
    
    // ============================================
    // Event: "With Music" Button Click
    // ============================================
    withMusicBtn.addEventListener('click', function() {
        // Start playing background music
        startBackgroundMusic();
        
        // Transition to main landing page
        transitionToMain();
    });
    
    // ============================================
    // Event: "Without Music" Button Click
    // ============================================
    withoutMusicBtn.addEventListener('click', function() {
        // Transition to main landing page without music
        transitionToMain();
    });
    
    // ============================================
    // Optional: Handle audio errors gracefully
    // ============================================
    backgroundMusic.addEventListener('error', function(e) {
        console.error('Error loading audio file. Please check the file path.');
        // You can add user notification here if needed
    });
    
    // ============================================
    // Optional: Pause music if user switches tabs
    // (Uncomment if desired)
    // ============================================
    // document.addEventListener('visibilitychange', function() {
    //     if (document.hidden) {
    //         backgroundMusic.pause();
    //     } else {
    //         if (!backgroundMusic.paused && backgroundMusic.currentTime > 0) {
    //             backgroundMusic.play();
    //         }
    //     }
    // });
});

// ============================================
// Hero Section - Countdown Timer
// ============================================

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // ============================================
    // Configuration - Easy to edit event date
    // ============================================
    // Update this date to your event date
    // Format: Year, Month (0-11), Day, Hour, Minute, Second
    const eventDate = new Date(2026, 0, 24, 22, 0, 0); // Example: December 15, 2025 at 6:00 PM
    // Note: Month is 0-indexed (0 = January, 11 = December)
    
    // ============================================
    // Get Countdown Elements
    // ============================================
    const daysElement = document.getElementById('days');
    const hoursElement = document.getElementById('hours');
    const minutesElement = document.getElementById('minutes');
    const secondsElement = document.getElementById('seconds');
    const countdownItems = document.querySelectorAll('.countdown-item');
    
    // ============================================
    // Function: Update Countdown Display
    // ============================================
    function updateCountdown() {
        const now = new Date().getTime();
        const distance = eventDate.getTime() - now;
        
        // If countdown has ended
        if (distance < 0) {
            daysElement.textContent = '00';
            hoursElement.textContent = '00';
            minutesElement.textContent = '00';
            secondsElement.textContent = '00';
            return;
        }
        
        // Calculate time units
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        // Update display with leading zeros
        const updateValue = (element, value, item) => {
            const formattedValue = String(value).padStart(2, '0');
            if (element.textContent !== formattedValue) {
                element.textContent = formattedValue;
                // Add animation class
                item.classList.add('updated');
                setTimeout(() => {
                    item.classList.remove('updated');
                }, 500);
            }
        };
        
        updateValue(daysElement, days, countdownItems[0]);
        updateValue(hoursElement, hours, countdownItems[1]);
        updateValue(minutesElement, minutes, countdownItems[2]);
        updateValue(secondsElement, seconds, countdownItems[3]);
    }
    
    // ============================================
    // Initialize Countdown
    // ============================================
    // Update immediately
    updateCountdown();
    
    // Update every second
    const countdownInterval = setInterval(updateCountdown, 1000);
    
    // ============================================
    // View Invitation Button Handler
    // ============================================
    const viewInvitationBtn = document.getElementById('view-invitation-btn');
    
    if (viewInvitationBtn) {
        viewInvitationBtn.addEventListener('click', function() {
            // Scroll to next section or perform action
            // Update this function based on your needs
            console.log('View Invitation button clicked');
            
            // Example: Scroll to next section
            // const nextSection = document.querySelector('.next-section');
            // if (nextSection) {
            //     nextSection.scrollIntoView({ behavior: 'smooth' });
            // }
            
            // Or trigger a modal, navigation, etc.
        });
    }
    
    // ============================================
    // Cleanup on page unload (optional)
    // ============================================
    window.addEventListener('beforeunload', function() {
        clearInterval(countdownInterval);
    });
});