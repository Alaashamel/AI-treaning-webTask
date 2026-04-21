// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    const icon = themeToggle.querySelector('i');
    if (body.classList.contains('dark-mode')) {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
});

// Smooth Scroll Navigation
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Video Modal
function openVideo(videoId) {
    const titles = {
        'intro': 'Introduction to AI',
        'chatgpt': 'Getting Started with ChatGPT',
        'prompts': 'Writing Better Prompts',
        'future': 'The Future of AI'
    };
    document.getElementById('videoTitle').textContent = titles[videoId] || 'Video';
    document.getElementById('videoModal').classList.add('show');
}

function closeVideo() {
    document.getElementById('videoModal').classList.remove('show');
}

// Close modal on outside click
document.getElementById('videoModal').addEventListener('click', function(e) {
    if (e.target === this) closeVideo();
});

// Gallery
const galleryImages = [
    { gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', caption: 'AI-Generated Art #1 - Abstract Dreams' },
    { gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', caption: 'AI-Generated Art #2 - Vibrant Sunset' },
    { gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', caption: 'AI-Generated Art #3 - Ocean Waves' },
    { gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)', caption: 'AI-Generated Art #4 - Digital Nature' },
    { gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)', caption: 'AI-Generated Art #5 - Neon City' },
    { gradient: 'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)', caption: 'AI-Generated Art #6 - Cosmic Journey' }
];
let currentGalleryIndex = 0;

function openGallery(index) {
    currentGalleryIndex = index;
    updateGalleryDisplay();
    document.getElementById('galleryModal').classList.add('show');
}

function closeGallery() {
    document.getElementById('galleryModal').classList.remove('show');
}

function navigateGallery(direction) {
    currentGalleryIndex += direction;
    if (currentGalleryIndex < 0) currentGalleryIndex = galleryImages.length - 1;
    if (currentGalleryIndex >= galleryImages.length) currentGalleryIndex = 0;
    updateGalleryDisplay();
}

function updateGalleryDisplay() {
    const img = galleryImages[currentGalleryIndex];
    document.getElementById('galleryImageDisplay').style.background = img.gradient;
    document.getElementById('galleryCaption').textContent = img.caption;
}

document.getElementById('galleryModal').addEventListener('click', function(e) {
    if (e.target === this) closeGallery();
});

// Quiz
const answers = { 1: 'B', 2: 'B', 3: 'B', 4: 'B', 5: 'C' };
let selectedAnswers = {};

function selectOption(element, questionNum) {
    const questionDiv = element.closest('.quiz-question');
    questionDiv.querySelectorAll('.quiz-option').forEach(opt => opt.classList.remove('selected'));
    element.classList.add('selected');
    selectedAnswers[questionNum] = element.dataset.value;
}

function submitQuiz() {
    let score = 0;
    Object.keys(answers).forEach(q => {
        if (selectedAnswers[q] === answers[q]) score++;
    });

    const resultDiv = document.getElementById('quizResult');
    const scoreDiv = document.getElementById('quizScore');
    const messageDiv = document.getElementById('quizMessage');

    scoreDiv.textContent = `${score}/5`;
    
    if (score >= 4) {
        resultDiv.className = 'quiz-result pass show';
        messageDiv.textContent = 'Great job! You know your AI!';
    } else if (score >= 2) {
        resultDiv.className = 'quiz-result show';
        messageDiv.textContent = 'Good effort! Review the guide and try again.';
    } else {
        resultDiv.className = 'quiz-result fail show';
        messageDiv.textContent = 'Keep learning! Read the guide and retry.';
    }
}