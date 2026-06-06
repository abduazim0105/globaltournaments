// ==================== TELEGRAM WEB APP INITIALIZATION ====================
const tg = window.Telegram?.WebApp;

if (tg) {
    tg.ready();
    tg.expand();
}

// ==================== STATE MANAGEMENT ====================
let currentUser = null;
let tournaments = [];
let carouselImages = [];
let currentCarouselIndex = 0;
let carouselInterval = null;

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', async () => {
    await initializeApp();
    setupEventListeners();
});

async function initializeApp() {
    try {
        // Get user ID from URL params or Telegram Web App
        const params = new URLSearchParams(window.location.search);
        const userId = params.get('user_id') || tg?.initDataUnsafe?.user?.id;
        
        if (!userId) {
            console.error('No user ID found');
            return;
        }

        // Load user data
        await loadUserData(userId);
        
        // Load tournaments
        await loadTournaments();
        
        // Load carousel images
        await loadCarouselImages();
        
        // Start carousel
        startCarousel();
    } catch (error) {
        console.error('Initialization error:', error);
    }
}

async function loadUserData(userId) {
    try {
        const response = await fetch(`http://localhost:5000/api/user/${userId}`);
        
        if (!response.ok) {
            // Create new user if doesn't exist
            currentUser = {
                id: userId,
                firstName: tg?.initDataUnsafe?.user?.first_name || 'User',
                username: tg?.initDataUnsafe?.user?.username || 'no_username',
                photoUrl: null,
                balance: 0
            };
        } else {
            currentUser = await response.json();
        }
        
        // Update header
        updateHeader();
    } catch (error) {
        console.error('Error loading user data:', error);
    }
}

function updateHeader() {
    if (!currentUser) return;
    
    // Set user photo
    const userPhoto = document.getElementById('userPhoto');
    userPhoto.src = currentUser.photoUrl || 'https://via.placeholder.com/50?text=User';
    
    // Set user nickname (first name)
    document.getElementById('userNickname').textContent = currentUser.firstName;
    
    // Set username
    document.getElementById('userUsername').textContent = `@${currentUser.username}`;
}

async function loadTournaments() {
    try {
        const response = await fetch('http://localhost:5000/api/tournaments/top/latest');
        tournaments = await response.json();
        renderTournaments();
    } catch (error) {
        console.error('Error loading tournaments:', error);
    }
}

function renderTournaments() {
    const tournamentsContainer = document.getElementById('tournamentsList');
    
    if (tournaments.length === 0) {
        tournamentsContainer.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">🏆</div>
                <div class="empty-state-text">Hali turnir yo'q</div>
            </div>
        `;
        return;
    }
    
    tournamentsContainer.innerHTML = tournaments.map(tournament => `
        <div class="tournament-card" data-tournament-id="${tournament.id}">
            <img 
                src="${tournament.image || 'https://via.placeholder.com/400x150?text=Tournament'}" 
                alt="${tournament.name}"
                class="tournament-image"
            />
            <div class="tournament-info">
                <div class="tournament-left">
                    <img 
                        src="https://via.placeholder.com/40?text=Agency"
                        alt="Agency"
                        class="tournament-agency-photo"
                    />
                    <div class="tournament-details">
                        <div class="tournament-name">${tournament.name}</div>
                        <div class="tournament-stats">
                            <span>${tournament.currentParticipants}/${tournament.totalSlots}</span>
                        </div>
                        <div class="tournament-balance">
                            💵 ${tournament.minBalance} min
                        </div>
                    </div>
                </div>
                <div class="tournament-right">
                    <div class="tournament-prize">${tournament.prizePool}</div>
                    <div class="tournament-label">Yutuq Fondi</div>
                </div>
            </div>
        </div>
    `).join('');
    
    // Add click handlers
    document.querySelectorAll('.tournament-card').forEach(card => {
        card.addEventListener('click', handleTournamentClick);
    });
}

async function loadCarouselImages() {
    try {
        const response = await fetch('http://localhost:5000/api/carousel');
        carouselImages = await response.json();
        renderCarousel();
    } catch (error) {
        console.error('Error loading carousel images:', error);
    }
}

function renderCarousel() {
    const carouselTrack = document.getElementById('carouselTrack');
    const indicatorsContainer = document.getElementById('carouselIndicators');
    
    if (carouselImages.length === 0) {
        carouselTrack.innerHTML = `
            <div class="carousel-item">
                <img src="https://via.placeholder.com/500x200?text=No+Images" alt="placeholder" />
            </div>
        `;
        return;
    }
    
    // Create carousel items
    carouselTrack.innerHTML = carouselImages.map(img => `
        <div class="carousel-item" data-tournament-id="${img.tournamentId}">
            <img src="${img.image}" alt="Tournament" />
        </div>
    `).join('');
    
    // Create indicators
    indicatorsContainer.innerHTML = carouselImages.map((_, index) => `
        <div class="indicator ${index === 0 ? 'active' : ''}" data-index="${index}"></div>
    `).join('');
    
    // Add click handlers
    document.querySelectorAll('.carousel-item').forEach(item => {
        item.addEventListener('click', handleCarouselItemClick);
    });
    
    document.querySelectorAll('.indicator').forEach(indicator => {
        indicator.addEventListener('click', handleIndicatorClick);
    });
}

function startCarousel() {
    if (carouselImages.length <= 1) return;
    
    carouselInterval = setInterval(() => {
        currentCarouselIndex = (currentCarouselIndex + 1) % carouselImages.length;
        updateCarouselPosition();
    }, 3000); // 3 seconds
}

function updateCarouselPosition() {
    const carouselTrack = document.getElementById('carouselTrack');
    carouselTrack.style.transform = `translateX(-${currentCarouselIndex * 100}%)`;
    
    // Update indicators
    document.querySelectorAll('.indicator').forEach((indicator, index) => {
        indicator.classList.toggle('active', index === currentCarouselIndex);
    });
}

function handleCarouselItemClick(e) {
    const tournamentId = e.currentTarget.dataset.tournamentId;
    goToTournamentDetails(tournamentId);
}

function handleIndicatorClick(e) {
    clearInterval(carouselInterval);
    currentCarouselIndex = parseInt(e.target.dataset.index);
    updateCarouselPosition();
    startCarousel();
}

function handleTournamentClick(e) {
    const tournamentId = e.currentTarget.dataset.tournamentId;
    goToTournamentDetails(tournamentId);
}

function goToTournamentDetails(tournamentId) {
    // Navigate to tournament details page
    console.log(`Going to tournament ${tournamentId}`);
    // In a real app, this would navigate to a tournament details page
}

// ==================== NOTIFICATION HANDLER ====================
function setupEventListeners() {
    const notificationBtn = document.getElementById('notificationBtn');
    const notificationPanel = document.getElementById('notificationPanel');
    
    notificationBtn.addEventListener('click', () => {
        const isVisible = notificationPanel.style.display !== 'none';
        notificationPanel.style.display = isVisible ? 'none' : 'block';
    });
    
    // Close notification panel when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.notification-btn') && !e.target.closest('.notification-panel')) {
            notificationPanel.style.display = 'none';
        }
    });
    
    // Navigation menu
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const page = item.dataset.page;
            
            // Remove active class from all items
            navItems.forEach(i => i.classList.remove('active'));
            
            // Add active class to clicked item
            item.classList.add('active');
            
            // Handle page navigation
            handlePageNavigation(page);
        });
    });
}

function handlePageNavigation(page) {
    switch(page) {
        case 'home':
            console.log('Home page');
            break;
        case 'tournaments':
            console.log('Tournaments page');
            break;
        case 'rating':
            console.log('Rating page');
            break;
        case 'agency':
            console.log('Agency page');
            break;
        case 'profile':
            console.log('Profile page');
            break;
    }
}

// ==================== UTILITIES ====================
function showNotification(message) {
    const notificationList = document.getElementById('notificationList');
    const notificationBadge = document.getElementById('notificationBadge');
    
    const notificationItem = document.createElement('div');
    notificationItem.className = 'notification-item';
    notificationItem.textContent = message;
    
    notificationList.appendChild(notificationItem);
    notificationBadge.style.display = 'flex';
}
