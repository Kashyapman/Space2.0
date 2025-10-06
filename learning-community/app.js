// Application Data
const appData = {
  "videos": [
    {
      "id": 1,
      "title": "JavaScript Fundamentals - Variables and Data Types",
      "creator": "CodeMaster Alex",
      "views": "15.2K",
      "duration": "12:34",
      "uploadDate": "2 days ago",
      "thumbnail": "https://via.placeholder.com/320x180/1a1a2e/16a085?text=JS+Fundamentals",
      "description": "Learn the basics of JavaScript variables, data types, and how to use them effectively in your code.",
      "category": "Programming",
      "likes": 1250,
      "dislikes": 23,
      "discussions": [
        {
          "id": 1,
          "user": "StudentDev",
          "question": "What's the difference between let and var?",
          "replies": [
            {
              "user": "CodeMaster Alex",
              "reply": "Great question! let has block scope while var has function scope. let is generally preferred in modern JavaScript."
            }
          ],
          "likes": 45
        }
      ]
    },
    {
      "id": 2,
      "title": "Machine Learning Basics - Linear Regression",
      "creator": "AI Guru Sarah",
      "views": "23.7K",
      "duration": "18:45",
      "uploadDate": "1 week ago",
      "thumbnail": "https://via.placeholder.com/320x180/2c2c54/e74c3c?text=ML+Regression",
      "description": "Understanding linear regression algorithms and their practical applications in machine learning.",
      "category": "Machine Learning",
      "likes": 2100,
      "dislikes": 45,
      "discussions": []
    },
    {
      "id": 3,
      "title": "Web Design Principles - Color Theory",
      "creator": "DesignPro Mike",
      "views": "8.9K",
      "duration": "15:22",
      "uploadDate": "3 days ago",
      "thumbnail": "https://via.placeholder.com/320x180/4a4a7a/f39c12?text=Color+Theory",
      "description": "Explore the fundamentals of color theory and how to apply them in modern web design.",
      "category": "Design",
      "likes": 890,
      "dislikes": 12,
      "discussions": []
    }
  ],
  "ebooks": [
    {
      "id": 1,
      "title": "Complete Guide to Modern JavaScript",
      "author": "Tech Authors Collective",
      "pages": 450,
      "category": "Programming",
      "description": "Comprehensive guide covering ES6+, async/await, modules, and modern JavaScript development patterns.",
      "downloadCount": "12.3K",
      "rating": 4.8,
      "cover": "https://via.placeholder.com/200x280/1a1a2e/16a085?text=JS+Guide"
    },
    {
      "id": 2,
      "title": "Machine Learning Fundamentals",
      "author": "Dr. Data Science",
      "pages": 380,
      "category": "Machine Learning",
      "description": "From basic statistics to advanced algorithms, this book covers everything you need to start your ML journey.",
      "downloadCount": "8.7K",
      "rating": 4.9,
      "cover": "https://via.placeholder.com/200x280/2c2c54/e74c3c?text=ML+Book"
    },
    {
      "id": 3,
      "title": "UI/UX Design Mastery",
      "author": "Creative Design Studio",
      "pages": 320,
      "category": "Design",
      "description": "Master the art of user interface and experience design with practical examples and case studies.",
      "downloadCount": "15.1K",
      "rating": 4.7,
      "cover": "https://via.placeholder.com/200x280/4a4a7a/f39c12?text=UX+Design"
    }
  ],
  "categories": ["All", "Programming", "Machine Learning", "Design", "Mathematics", "Science"],
  "user": {
    "isLoggedIn": false,
    "name": "",
    "avatar": ""
  }
};

// Application State
let currentSection = 'videos';
let currentCategory = 'All';
let currentVideo = null;
let searchQuery = '';
let isAuthMode = 'login'; // 'login' or 'register'

// DOM Elements
const sidebarLinks = document.querySelectorAll('.sidebar__link');
const contentSections = document.querySelectorAll('.content-section');
const videoGrid = document.getElementById('videoGrid');
const ebookGrid = document.getElementById('ebookGrid');
const discussionsContainer = document.getElementById('discussionsContainer');
const categoryFilters = document.getElementById('categoryFilters');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const profileBtn = document.getElementById('profileBtn');
const videoCount = document.getElementById('videoCount');
const ebookCount = document.getElementById('ebookCount');

// Modal Elements
const authModal = document.getElementById('authModal');
const videoModal = document.getElementById('videoModal');
const ebookModal = document.getElementById('ebookModal');
const modalBackdrop = document.getElementById('modalBackdrop');
const videoModalBackdrop = document.getElementById('videoModalBackdrop');
const ebookModalBackdrop = document.getElementById('ebookModalBackdrop');

// Auth Modal Elements
const modalTitle = document.getElementById('modalTitle');
const modalClose = document.getElementById('modalClose');
const authForm = document.getElementById('authForm');
const nameGroup = document.getElementById('nameGroup');
const emailInput = document.getElementById('emailInput');
const nameInput = document.getElementById('nameInput');
const passwordInput = document.getElementById('passwordInput');
const authSubmitBtn = document.getElementById('authSubmitBtn');
const authToggleText = document.getElementById('authToggleText');
const authToggleBtn = document.getElementById('authToggleBtn');

// Video Modal Elements
const videoModalClose = document.getElementById('videoModalClose');
const videoPlayer = document.getElementById('videoPlayer');
const currentVideoTitle = document.getElementById('currentVideoTitle');
const currentVideoViews = document.getElementById('currentVideoViews');
const currentVideoDescription = document.getElementById('currentVideoDescription');
const likeBtn = document.getElementById('likeBtn');
const dislikeBtn = document.getElementById('dislikeBtn');
const likeCount = document.getElementById('likeCount');
const dislikeCount = document.getElementById('dislikeCount');
const discussionThread = document.getElementById('discussionThread');
const newDiscussionText = document.getElementById('newDiscussionText');
const submitDiscussion = document.getElementById('submitDiscussion');

// E-book Modal Elements
const ebookModalClose = document.getElementById('ebookModalClose');
const ebookTitle = document.getElementById('ebookTitle');

// Initialize App
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
});

function initializeApp() {
    renderCategoryFilters();
    renderVideos();
    renderEbooks();
    renderDiscussions();
    updateUserUI();
}

function setupEventListeners() {
    // Sidebar Navigation
    sidebarLinks.forEach(link => {
        link.addEventListener('click', handleSectionChange);
    });

    // Search Functionality
    searchInput.addEventListener('input', handleSearch);
    searchBtn.addEventListener('click', handleSearch);
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            handleSearch();
        }
    });

    // Profile/Login Button
    profileBtn.addEventListener('click', handleProfileClick);

    // Auth Modal Events
    modalClose.addEventListener('click', closeAuthModal);
    modalBackdrop.addEventListener('click', closeAuthModal);
    authForm.addEventListener('submit', handleAuthSubmit);
    authToggleBtn.addEventListener('click', toggleAuthMode);

    // Video Modal Events
    videoModalClose.addEventListener('click', closeVideoModal);
    videoModalBackdrop.addEventListener('click', closeVideoModal);
    likeBtn.addEventListener('click', handleLike);
    dislikeBtn.addEventListener('click', handleDislike);
    submitDiscussion.addEventListener('click', handleNewDiscussion);

    // E-book Modal Events
    ebookModalClose.addEventListener('click', closeEbookModal);
    ebookModalBackdrop.addEventListener('click', closeEbookModal);

    // New Discussion Button
    const newDiscussionBtn = document.getElementById('newDiscussionBtn');
    if (newDiscussionBtn) {
        newDiscussionBtn.addEventListener('click', () => {
            if (!appData.user.isLoggedIn) {
                showAuthModal();
                return;
            }
            // Show discussion creation form
            alert('Discussion creation feature coming soon!');
        });
    }
}

// Navigation Functions
function handleSectionChange(e) {
    e.preventDefault();
    const section = e.target.closest('.sidebar__link').dataset.section;
    
    // Update active sidebar link
    sidebarLinks.forEach(link => link.classList.remove('active'));
    e.target.closest('.sidebar__link').classList.add('active');
    
    // Update active content section
    contentSections.forEach(section => section.classList.remove('active'));
    document.getElementById(`${section}Section`).classList.add('active');
    
    currentSection = section;
    
    // Refresh content based on current filters
    if (section === 'videos') {
        renderVideos();
    } else if (section === 'ebooks') {
        renderEbooks();
    } else if (section === 'discussions') {
        renderDiscussions();
    }
}

// Category Filter Functions
function renderCategoryFilters() {
    categoryFilters.innerHTML = appData.categories.map(category => `
        <button class="category-filter ${category === currentCategory ? 'active' : ''}" 
                data-category="${category}">
            ${category}
        </button>
    `).join('');
    
    // Add event listeners to category filters
    document.querySelectorAll('.category-filter').forEach(filter => {
        filter.addEventListener('click', function() {
            const category = this.dataset.category;
            
            // Update active filter
            document.querySelectorAll('.category-filter').forEach(f => f.classList.remove('active'));
            this.classList.add('active');
            
            currentCategory = category;
            
            // Re-render content
            if (currentSection === 'videos') {
                renderVideos();
            } else if (currentSection === 'ebooks') {
                renderEbooks();
            }
        });
    });
}

// Video Functions
function renderVideos() {
    const filteredVideos = getFilteredContent(appData.videos);
    videoCount.textContent = filteredVideos.length;
    
    videoGrid.innerHTML = filteredVideos.map(video => `
        <div class="video-card" data-video-id="${video.id}">
            <div class="video-thumbnail">
                <img src="${video.thumbnail}" alt="${video.title}">
                <span class="video-duration">${video.duration}</span>
            </div>
            <div class="video-info">
                <h3 class="video-title">${video.title}</h3>
                <p class="video-creator">${video.creator}</p>
                <div class="video-meta">
                    <span class="video-views">${video.views} views • ${video.uploadDate}</span>
                    <span class="video-category">${video.category}</span>
                </div>
            </div>
        </div>
    `).join('');
    
    // Add click listeners to video cards
    document.querySelectorAll('.video-card').forEach(card => {
        card.addEventListener('click', function() {
            const videoId = parseInt(this.dataset.videoId);
            openVideoModal(videoId);
        });
    });
}

function openVideoModal(videoId) {
    currentVideo = appData.videos.find(v => v.id === videoId);
    if (!currentVideo) return;
    
    // Update modal content
    document.getElementById('videoModalTitle').textContent = currentVideo.title;
    currentVideoTitle.textContent = currentVideo.title;
    currentVideoViews.textContent = `${currentVideo.views} views • ${currentVideo.uploadDate}`;
    currentVideoDescription.textContent = currentVideo.description;
    likeCount.textContent = currentVideo.likes;
    dislikeCount.textContent = currentVideo.dislikes;
    
    // Render discussions
    renderVideoDiscussions();
    
    // Show modal
    videoModal.classList.remove('hidden');
}

function closeVideoModal() {
    videoModal.classList.add('hidden');
    currentVideo = null;
}

function renderVideoDiscussions() {
    if (!currentVideo || !currentVideo.discussions) {
        discussionThread.innerHTML = '<p>No discussions yet. Be the first to ask a question!</p>';
        return;
    }
    
    discussionThread.innerHTML = currentVideo.discussions.map(discussion => `
        <div class="discussion-card">
            <div class="discussion-header">
                <span class="discussion-user">${discussion.user}</span>
                <div class="discussion-likes">
                    <svg width="16" height="16" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.333v5.43a2 2 0 001.106 1.79l.05.025A4 4 0 008.943 18h5.416a2 2 0 001.962-1.608l1.2-6A2 2 0 0015.56 8H12V4a2 2 0 00-2-2 1 1 0 00-1 1v.667a4 4 0 01-.8 2.4L6.8 7.933a4 4 0 00-.8 2.4z"></path>
                    </svg>
                    ${discussion.likes}
                </div>
            </div>
            <div class="discussion-question">${discussion.question}</div>
            ${discussion.replies ? `
                <div class="discussion-replies">
                    ${discussion.replies.map(reply => `
                        <div class="discussion-reply">
                            <div class="reply-user">${reply.user}</div>
                            <div class="reply-text">${reply.reply}</div>
                        </div>
                    `).join('')}
                </div>
            ` : ''}
        </div>
    `).join('');
}

function handleLike() {
    if (!appData.user.isLoggedIn) {
        showAuthModal();
        return;
    }
    
    if (!currentVideo) return;
    
    // Toggle like state
    if (likeBtn.classList.contains('active')) {
        likeBtn.classList.remove('active');
        currentVideo.likes--;
    } else {
        likeBtn.classList.add('active');
        dislikeBtn.classList.remove('active');
        currentVideo.likes++;
        if (currentVideo.dislikes > 0) {
            currentVideo.dislikes--;
        }
    }
    
    // Update display
    likeCount.textContent = currentVideo.likes;
    dislikeCount.textContent = currentVideo.dislikes;
}

function handleDislike() {
    if (!appData.user.isLoggedIn) {
        showAuthModal();
        return;
    }
    
    if (!currentVideo) return;
    
    // Toggle dislike state
    if (dislikeBtn.classList.contains('active')) {
        dislikeBtn.classList.remove('active');
        currentVideo.dislikes--;
    } else {
        dislikeBtn.classList.add('active');
        likeBtn.classList.remove('active');
        currentVideo.dislikes++;
        if (currentVideo.likes > 0) {
            currentVideo.likes--;
        }
    }
    
    // Update display
    likeCount.textContent = currentVideo.likes;
    dislikeCount.textContent = currentVideo.dislikes;
}

function handleNewDiscussion() {
    if (!appData.user.isLoggedIn) {
        showAuthModal();
        return;
    }
    
    const questionText = newDiscussionText.value.trim();
    if (!questionText) return;
    
    // Add new discussion
    const newDiscussion = {
        id: Date.now(),
        user: appData.user.name,
        question: questionText,
        replies: [],
        likes: 0
    };
    
    currentVideo.discussions.push(newDiscussion);
    
    // Clear input and re-render
    newDiscussionText.value = '';
    renderVideoDiscussions();
}

// E-book Functions
function renderEbooks() {
    const filteredEbooks = getFilteredContent(appData.ebooks);
    ebookCount.textContent = filteredEbooks.length;
    
    ebookGrid.innerHTML = filteredEbooks.map(ebook => `
        <div class="ebook-card" data-ebook-id="${ebook.id}">
            <div class="ebook-cover">
                <img src="${ebook.cover}" alt="${ebook.title}">
            </div>
            <div class="ebook-info">
                <h3 class="ebook-title">${ebook.title}</h3>
                <p class="ebook-author">by ${ebook.author}</p>
                <div class="ebook-stats">
                    <div class="ebook-rating">
                        <svg width="16" height="16" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                        </svg>
                        ${ebook.rating}
                    </div>
                    <span>${ebook.downloadCount} downloads</span>
                </div>
                <p class="ebook-description">${ebook.description}</p>
            </div>
        </div>
    `).join('');
    
    // Add click listeners to ebook cards
    document.querySelectorAll('.ebook-card').forEach(card => {
        card.addEventListener('click', function() {
            const ebookId = parseInt(this.dataset.ebookId);
            openEbookModal(ebookId);
        });
    });
}

function openEbookModal(ebookId) {
    const ebook = appData.ebooks.find(e => e.id === ebookId);
    if (!ebook) return;
    
    document.getElementById('ebookModalTitle').textContent = ebook.title;
    ebookTitle.textContent = ebook.title;
    
    ebookModal.classList.remove('hidden');
}

function closeEbookModal() {
    ebookModal.classList.add('hidden');
}

// Discussion Functions
function renderDiscussions() {
    const allDiscussions = [];
    
    // Collect all discussions from videos
    appData.videos.forEach(video => {
        if (video.discussions && video.discussions.length > 0) {
            video.discussions.forEach(discussion => {
                allDiscussions.push({
                    ...discussion,
                    videoTitle: video.title,
                    videoId: video.id
                });
            });
        }
    });
    
    if (allDiscussions.length === 0) {
        discussionsContainer.innerHTML = `
            <div class="discussion-card">
                <p>No discussions yet. Watch some videos and start asking questions!</p>
            </div>
        `;
        return;
    }
    
    discussionsContainer.innerHTML = allDiscussions.map(discussion => `
        <div class="discussion-card">
            <div class="discussion-header">
                <div>
                    <span class="discussion-user">${discussion.user}</span>
                    <div style="font-size: var(--font-size-sm); color: var(--color-gray-400); margin-top: 4px;">
                        From video: "${discussion.videoTitle}"
                    </div>
                </div>
                <div class="discussion-likes">
                    <svg width="16" height="16" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.333v5.43a2 2 0 001.106 1.79l.05.025A4 4 0 008.943 18h5.416a2 2 0 001.962-1.608l1.2-6A2 2 0 0015.56 8H12V4a2 2 0 00-2-2 1 1 0 00-1 1v.667a4 4 0 01-.8 2.4L6.8 7.933a4 4 0 00-.8 2.4z"></path>
                    </svg>
                    ${discussion.likes}
                </div>
            </div>
            <div class="discussion-question">${discussion.question}</div>
            ${discussion.replies && discussion.replies.length > 0 ? `
                <div class="discussion-replies">
                    ${discussion.replies.map(reply => `
                        <div class="discussion-reply">
                            <div class="reply-user">${reply.user}</div>
                            <div class="reply-text">${reply.reply}</div>
                        </div>
                    `).join('')}
                </div>
            ` : ''}
        </div>
    `).join('');
}

// Search and Filter Functions
function handleSearch() {
    searchQuery = searchInput.value.trim().toLowerCase();
    
    if (currentSection === 'videos') {
        renderVideos();
    } else if (currentSection === 'ebooks') {
        renderEbooks();
    }
}

function getFilteredContent(items) {
    return items.filter(item => {
        const matchesCategory = currentCategory === 'All' || item.category === currentCategory;
        const matchesSearch = !searchQuery || 
            item.title.toLowerCase().includes(searchQuery) ||
            (item.creator && item.creator.toLowerCase().includes(searchQuery)) ||
            (item.author && item.author.toLowerCase().includes(searchQuery)) ||
            item.description.toLowerCase().includes(searchQuery);
        
        return matchesCategory && matchesSearch;
    });
}

// Authentication Functions
function handleProfileClick() {
    if (appData.user.isLoggedIn) {
        // Show user menu or logout
        if (confirm('Do you want to logout?')) {
            logout();
        }
    } else {
        showAuthModal();
    }
}

function showAuthModal() {
    updateAuthModal();
    authModal.classList.remove('hidden');
}

function closeAuthModal() {
    authModal.classList.add('hidden');
    clearAuthForm();
}

function updateAuthModal() {
    if (isAuthMode === 'login') {
        modalTitle.textContent = 'Login';
        nameGroup.classList.add('hidden');
        authSubmitBtn.textContent = 'Login';
        authToggleText.textContent = "Don't have an account?";
        authToggleBtn.textContent = 'Register';
    } else {
        modalTitle.textContent = 'Register';
        nameGroup.classList.remove('hidden');
        authSubmitBtn.textContent = 'Register';
        authToggleText.textContent = 'Already have an account?';
        authToggleBtn.textContent = 'Login';
    }
}

function toggleAuthMode() {
    isAuthMode = isAuthMode === 'login' ? 'register' : 'login';
    updateAuthModal();
    clearAuthForm();
}

function handleAuthSubmit(e) {
    e.preventDefault();
    
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();
    const name = nameInput.value.trim();
    
    if (!email || !password) {
        alert('Please fill in all required fields');
        return;
    }
    
    if (isAuthMode === 'register' && !name) {
        alert('Please enter your full name');
        return;
    }
    
    // Simulate authentication
    appData.user.isLoggedIn = true;
    appData.user.name = isAuthMode === 'register' ? name : 'User';
    appData.user.avatar = `https://via.placeholder.com/32x32/00d4ff/ffffff?text=${appData.user.name.charAt(0)}`;
    
    updateUserUI();
    closeAuthModal();
}

function logout() {
    appData.user.isLoggedIn = false;
    appData.user.name = '';
    appData.user.avatar = '';
    updateUserUI();
}

function updateUserUI() {
    const profileText = document.querySelector('.profile-text');
    const profileAvatar = document.getElementById('profileAvatar');
    
    if (appData.user.isLoggedIn) {
        profileText.textContent = appData.user.name;
        profileAvatar.classList.remove('hidden');
        profileAvatar.querySelector('.avatar-img').src = appData.user.avatar;
    } else {
        profileText.textContent = 'Login';
        profileAvatar.classList.add('hidden');
    }
}

function clearAuthForm() {
    emailInput.value = '';
    passwordInput.value = '';
    nameInput.value = '';
}