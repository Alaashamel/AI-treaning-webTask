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

// Video Modal with YouTube embeds
const videoData = {
    'intro': {
        title: 'Introduction to AI',
        desc: 'Learn the basics of artificial intelligence and its applications.',
        duration: '10:21',
        youtubeId: 'ubGZbqHA8kk' // AI for Everyone - DeepLearning.AI
    },
    'chatgpt': {
        title: 'How to Use ChatGPT',
        desc: 'A complete guide to using ChatGPT effectively.',
        duration: '8:15',
        youtubeId: '2p2-4K9K2mI' // ChatGPT Tutorial
    },
    'prompts': {
        title: 'Mastering AI Prompts',
        desc: 'Learn the art of writing effective AI prompts.',
        duration: '12:45',
        youtubeId: 'F7hnLJkG8y8' // Prompt Engineering Tutorial
    },
    'future': {
        title: 'The Future of AI',
        desc: 'Explore upcoming AI trends and innovations.',
        duration: '15:30',
        youtubeId: 'WS2P2-4K9K2mI' // AI Future
    }
};

function openVideo(videoId) {
    const video = videoData[videoId];
    if (!video) return;
    
    document.getElementById('videoTitle').textContent = video.title;
    document.getElementById('videoDesc').textContent = video.desc;
    document.getElementById('videoDuration').textContent = video.duration;
    
    const iframeContainer = document.getElementById('videoIframeContainer');
    iframeContainer.innerHTML = `<iframe src="https://www.youtube.com/embed/${video.youtubeId}?autoplay=1" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
    
    document.getElementById('videoModal').classList.add('show');
}

function closeVideo() {
    document.getElementById('videoModal').classList.remove('show');
    // Clear iframe to stop video playback
    setTimeout(() => {
        document.getElementById('videoIframeContainer').innerHTML = '';
    }, 300);
}

// Close modal on outside click
document.getElementById('videoModal').addEventListener('click', function(e) {
    if (e.target === this) closeVideo();
});

// Gallery with real Unsplash images
const galleryImages = [
    { 
        thumbnail: 'https://images.unsplash.com/photo-1677442136019-20580c2c7255?w=400&h=400&fit=crop',
        full: 'https://images.unsplash.com/photo-1677442136019-20580c2c7255?w=1200&h=800&fit=crop',
        caption: 'Neural Networks - Deep Learning Architecture' 
    },
    { 
        thumbnail: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=400&h=400&fit=crop',
        full: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=1200&h=800&fit=crop',
        caption: 'AI Robotics - The Future of Automation' 
    },
    { 
        thumbnail: 'https://images.unsplash.com/photo-1558591710-4b3741e67469?w=400&h=400&fit=crop',
        full: 'https://images.unsplash.com/photo-1558591710-4b3741e67469?w=1200&h=800&fit=crop',
        caption: 'Digital Intelligence - Modern Computing' 
    },
    { 
        thumbnail: 'https://images.unsplash.com/photo-1633356122544-f344324b4bdb?w=400&h=400&fit=crop',
        full: 'https://images.unsplash.com/photo-1633356122544-f344324b4bdb?w=1200&h=800&fit=crop',
        caption: 'Tech Innovation - AI Solutions' 
    },
    { 
        thumbnail: 'https://images.unsplash.com/photo-1485827404702-89b55a2ee184?w=400&h=400&fit=crop',
        full: 'https://images.unsplash.com/photo-1485827404702-89b55a2ee184?w=1200&h=800&fit=crop',
        caption: 'Future Technology - AI Integration' 
    },
    { 
        thumbnail: 'https://images.unsplash.com/photo-1535378917042-10aeb3445096?w=400&h=400&fit=crop',
        full: 'https://images.unsplash.com/photo-1535378917042-10aeb3445096?w=1200&h=800&fit=crop',
        caption: 'Visualization - AI Data Analysis' 
    }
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
    document.getElementById('galleryImageDisplay').src = img.full;
    document.getElementById('galleryImageDisplay').alt = img.caption;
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