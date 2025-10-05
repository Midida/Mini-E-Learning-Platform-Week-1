// Course Data
const courses = [
    {
        id: 1,
        title: "JavaScript Fundamentals",
        description: "Learn the basics of JavaScript programming including variables, functions, and DOM manipulation.",
        duration: "4 weeks",
        lessons: 12,
        completed: false,
        fullDescription: "This comprehensive JavaScript course covers everything you need to know to get started with web development. You'll learn about variables, data types, functions, loops, conditionals, and how to manipulate the DOM to create interactive web pages.",
        lessonsList: [
            "Introduction to JavaScript",
            "Variables and Data Types",
            "Functions and Scope",
            "Arrays and Objects",
            "DOM Manipulation",
            "Event Handling",
            "Loops and Conditionals",
            "Error Handling",
            "Asynchronous JavaScript",
            "ES6+ Features",
            "Project: Interactive Calculator",
            "Final Project: Todo App"
        ]
    },
    {
        id: 2,
        title: "React Development",
        description: "Master React.js and build modern, interactive user interfaces with components, hooks, and state management.",
        duration: "6 weeks",
        lessons: 18,
        completed: false,
        fullDescription: "Dive deep into React development and learn how to build scalable, maintainable web applications. This course covers components, JSX, props, state, hooks, routing, and state management with Context API and Redux.",
        lessonsList: [
            "Introduction to React",
            "JSX and Components",
            "Props and State",
            "Event Handling in React",
            "Conditional Rendering",
            "Lists and Keys",
            "Forms in React",
            "Component Lifecycle",
            "React Hooks - useState",
            "React Hooks - useEffect",
            "Custom Hooks",
            "Context API",
            "React Router",
            "State Management with Redux",
            "Testing React Components",
            "Performance Optimization",
            "Project: E-commerce App",
            "Final Project: Social Media Dashboard"
        ]
    },
    {
        id: 3,
        title: "Node.js Backend Development",
        description: "Build robust server-side applications with Node.js, Express, and MongoDB for full-stack development.",
        duration: "8 weeks",
        lessons: 24,
        completed: false,
        fullDescription: "Learn to build powerful backend applications using Node.js and Express. This course covers server setup, API development, database integration with MongoDB, authentication, security, and deployment strategies.",
        lessonsList: [
            "Introduction to Node.js",
            "Setting up Development Environment",
            "Node.js Modules and NPM",
            "File System Operations",
            "HTTP Module and Servers",
            "Introduction to Express.js",
            "Routing in Express",
            "Middleware Functions",
            "Template Engines",
            "Handling Forms and File Uploads",
            "Introduction to MongoDB",
            "Mongoose ODM",
            "CRUD Operations",
            "User Authentication",
            "JWT Tokens",
            "Password Hashing",
            "API Security Best Practices",
            "Error Handling",
            "Testing APIs",
            "Environment Variables",
            "Deployment with Heroku",
            "Project: Blog API",
            "Project: E-commerce Backend",
            "Final Project: Social Media API"
        ]
    },
    {
        id: 4,
        title: "Python Data Science",
        description: "Explore data analysis, visualization, and machine learning using Python, pandas, and scikit-learn.",
        duration: "10 weeks",
        lessons: 30,
        completed: false,
        fullDescription: "Master data science with Python and learn to analyze, visualize, and extract insights from data. This course covers NumPy, pandas, matplotlib, seaborn, and introduces machine learning concepts with scikit-learn.",
        lessonsList: [
            "Introduction to Data Science",
            "Python for Data Science",
            "NumPy Fundamentals",
            "Introduction to Pandas",
            "Data Loading and Inspection",
            "Data Cleaning Techniques",
            "Data Transformation",
            "Handling Missing Data",
            "Data Aggregation and Grouping",
            "Introduction to Matplotlib",
            "Advanced Plotting with Matplotlib",
            "Data Visualization with Seaborn",
            "Statistical Analysis",
            "Correlation and Regression",
            "Introduction to Machine Learning",
            "Supervised Learning Concepts",
            "Linear Regression",
            "Logistic Regression",
            "Decision Trees",
            "Random Forest",
            "Model Evaluation Metrics",
            "Cross-Validation",
            "Feature Engineering",
            "Unsupervised Learning",
            "Clustering Algorithms",
            "Principal Component Analysis",
            "Project: Sales Data Analysis",
            "Project: Customer Segmentation",
            "Project: Predictive Modeling",
            "Final Project: Complete Data Science Pipeline"
        ]
    }
];

// User Management
let currentUser = null;
let users = JSON.parse(localStorage.getItem('edulearn_users')) || [];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    const savedUser = localStorage.getItem('edulearn_current_user');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        updateUserInterface();
    }
    
    // Load courses and show home page
    loadCourses();
    showHome();
    
    // Setup form event listeners
    setupFormListeners();
});

// Navigation Functions
function showHome() {
    hideAllPages();
    document.getElementById('home-page').classList.add('active');
    loadCourses();
}

function showCourseDetail(courseId) {
    hideAllPages();
    document.getElementById('course-detail-page').classList.add('active');
    loadCourseDetail(courseId);
}

function showLogin() {
    hideAllPages();
    document.getElementById('login-page').classList.add('active');
}

function showSignup() {
    hideAllPages();
    document.getElementById('signup-page').classList.add('active');
}

function hideAllPages() {
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));
}

// Course Functions
function loadCourses() {
    const coursesGrid = document.getElementById('courses-grid');
    coursesGrid.innerHTML = '';
    
    courses.forEach(course => {
        const courseCard = createCourseCard(course);
        coursesGrid.appendChild(courseCard);
    });
}

function createCourseCard(course) {
    const card = document.createElement('div');
    card.className = 'course-card';
    card.onclick = () => showCourseDetail(course.id);
    
    const completionStatus = course.completed ? 
        '<span class="status-badge status-completed">✓ Completed</span>' : 
        '<span class="status-badge status-not-completed">Not Started</span>';
    
    card.innerHTML = `
        <h3>${course.title}</h3>
        <p>${course.description}</p>
        <div class="course-meta">
            <span class="course-duration">📅 ${course.duration}</span>
            <span class="course-lessons">📚 ${course.lessons} lessons</span>
        </div>
        <div class="completion-status">
            ${completionStatus}
        </div>
    `;
    
    return card;
}

function loadCourseDetail(courseId) {
    const course = courses.find(c => c.id === courseId);
    if (!course) return;
    
    const detailContent = document.getElementById('course-detail-content');
    
    const lessonsHtml = course.lessonsList.map((lesson, index) => 
        `<li class="lesson-item">${index + 1}. ${lesson}</li>`
    ).join('');
    
    const completionButton = course.completed ? 
        `<button class="btn btn-success" disabled>✓ Course Completed</button>` :
        `<button class="btn btn-primary" onclick="markCourseCompleted(${courseId})">Mark as Completed</button>`;
    
    detailContent.innerHTML = `
        <div class="course-detail">
            <h1>${course.title}</h1>
            <div class="course-meta">
                <span class="course-duration">📅 Duration: ${course.duration}</span>
                <span class="course-lessons">📚 ${course.lessons} lessons</span>
            </div>
            <div class="course-description">
                <p>${course.fullDescription}</p>
            </div>
            <div class="lessons-section">
                <h3>Course Lessons</h3>
                <ul class="lessons-list">
                    ${lessonsHtml}
                </ul>
            </div>
            <div class="completion-section">
                ${completionButton}
            </div>
        </div>
    `;
}

function markCourseCompleted(courseId) {
    if (!currentUser) {
        alert('Please login to mark courses as completed!');
        showLogin();
        return;
    }
    
    const course = courses.find(c => c.id === courseId);
    if (course) {
        course.completed = true;
        
        // Save completion to user's profile
        if (!currentUser.completedCourses) {
            currentUser.completedCourses = [];
        }
        if (!currentUser.completedCourses.includes(courseId)) {
            currentUser.completedCourses.push(courseId);
        }
        
        // Update localStorage
        localStorage.setItem('edulearn_current_user', JSON.stringify(currentUser));
        
        // Update the users array
        const userIndex = users.findIndex(u => u.email === currentUser.email);
        if (userIndex !== -1) {
            users[userIndex] = currentUser;
            localStorage.setItem('edulearn_users', JSON.stringify(users));
        }
        
        // Reload the course detail page
        loadCourseDetail(courseId);
        
        // Show success message
        showNotification('🎉 Congratulations! Course marked as completed!', 'success');
    }
}

// Authentication Functions
function setupFormListeners() {
    document.getElementById('login-form').addEventListener('submit', handleLogin);
    document.getElementById('signup-form').addEventListener('submit', handleSignup);
}

function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        currentUser = user;
        localStorage.setItem('edulearn_current_user', JSON.stringify(currentUser));
        
        // Load user's completed courses
        if (user.completedCourses) {
            courses.forEach(course => {
                course.completed = user.completedCourses.includes(course.id);
            });
        }
        
        updateUserInterface();
        showHome();
        showNotification('Welcome back! Successfully logged in.', 'success');
    } else {
        showNotification('Invalid email or password. Please try again.', 'error');
    }
}

function handleSignup(e) {
    e.preventDefault();
    
    const name = document.getElementById('signup-name').value;
    const email = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;
    
    // Check if user already exists
    if (users.find(u => u.email === email)) {
        showNotification('User with this email already exists!', 'error');
        return;
    }
    
    // Create new user
    const newUser = {
        name: name,
        email: email,
        password: password,
        completedCourses: []
    };
    
    users.push(newUser);
    localStorage.setItem('edulearn_users', JSON.stringify(users));
    
    currentUser = newUser;
    localStorage.setItem('edulearn_current_user', JSON.stringify(currentUser));
    
    updateUserInterface();
    showHome();
    showNotification('Account created successfully! Welcome to EduLearn!', 'success');
}

function logout() {
    currentUser = null;
    localStorage.removeItem('edulearn_current_user');
    
    // Reset course completion status
    courses.forEach(course => {
        course.completed = false;
    });
    
    updateUserInterface();
    showHome();
    showNotification('Successfully logged out!', 'success');
}

function updateUserInterface() {
    const authButtons = document.querySelector('.auth-buttons');
    const userStatus = document.getElementById('user-status');
    
    if (currentUser) {
        authButtons.style.display = 'none';
        userStatus.classList.remove('hidden');
        document.getElementById('user-name').textContent = `Welcome, ${currentUser.name}!`;
    } else {
        authButtons.style.display = 'flex';
        userStatus.classList.add('hidden');
    }
}

// Notification System
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <span>${message}</span>
        <button onclick="this.parentElement.remove()">×</button>
    `;
    
    // Add notification styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        z-index: 1001;
        display: flex;
        align-items: center;
        gap: 15px;
        max-width: 400px;
        animation: slideIn 0.3s ease;
    `;
    
    const closeButton = notification.querySelector('button');
    closeButton.style.cssText = `
        background: none;
        border: none;
        color: white;
        font-size: 18px;
        cursor: pointer;
        padding: 0;
        width: 20px;
        height: 20px;
        display: flex;
        align-items: center;
        justify-content: center;
    `;
    
    document.body.appendChild(notification);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

// Add slide-in animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);

