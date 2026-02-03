import { jobs, prepQuestions, companyPrep, dsaSheet } from './data.js';

const appContent = document.getElementById('app-content');

// Helper to update icons
const refreshIcons = () => {
    if (window.lucide) {
        window.lucide.createIcons();
    }
};

// --- Page Renderers ---

const renderHome = () => {
    appContent.innerHTML = `
        <section class="hero fade-in">
            <div class="container">
                <h1>Supercharge Your <span>Career Journey</span></h1>
                <p>Find top tech jobs and master your interview rounds with our curated prep resources, all in one platform.</p>
                <div class="hero-btns">
                    <button class="btn btn-primary" onclick="navigateTo('jobs')">Find Jobs</button>
                    <button class="btn btn-outline" onclick="navigateTo('prep')">Start Preparing</button>
                </div>
            </div>
        </section>

        <section class="container features fade-in">
            <div class="feature-card" onclick="navigateTo('jobs')">
                <div class="feature-icon"><i data-lucide="briefcase"></i></div>
                <h3>Job Portal</h3>
                <p>Browse thousands of job opportunities across top tech companies worldwide.</p>
            </div>
            <div class="feature-card" onclick="navigateTo('prep')">
                <div class="feature-icon"><i data-lucide="book-open"></i></div>
                <h3>Interview Prep</h3>
                <p>Master Aptitude, Technical, and HR rounds with our comprehensive question banks.</p>
            </div>
            <div class="feature-card" onclick="navigateTo('dsa')">
                <div class="feature-icon"><i data-lucide="code-2"></i></div>
                <h3>DSA Prep Sheet</h3>
                <p>A topic-wise curated list of DSA problems to make you interview-ready.</p>
            </div>
        </section>
    `;
    refreshIcons();
};

const renderJobs = () => {
    appContent.innerHTML = `
        <div class="container fade-in">
            <div style="padding-top: 100px;">
                <h1>Available <span style="background: linear-gradient(to right, var(--primary), var(--secondary)); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">Opportunities</span></h1>
                <div class="jobs-layout">
                    <aside class="filters">
                        <div class="filter-group">
                            <h4>Job Type</h4>
                            <div class="filter-item"><input type="checkbox" checked> Full-time</div>
                            <div class="filter-item"><input type="checkbox"> Internship</div>
                            <div class="filter-item"><input type="checkbox"> Contract</div>
                        </div>
                        <div class="filter-group">
                            <h4>Location</h4>
                            <div class="filter-item"><input type="checkbox" checked> Remote</div>
                            <div class="filter-item"><input type="checkbox"> On-site</div>
                        </div>
                    </aside>
                    <div class="job-list">
                        ${jobs.map(job => `
                            <div class="job-card">
                                <div class="job-info">
                                    <h3>${job.title}</h3>
                                    <div class="job-meta">
                                        <span><i data-lucide="building" style="width: 14px;"></i> ${job.company}</span>
                                        <span><i data-lucide="map-pin" style="width: 14px;"></i> ${job.location}</span>
                                        <span><i data-lucide="clock" style="width: 14px;"></i> ${job.posted}</span>
                                    </div>
                                    <div class="job-tags">
                                        ${job.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                                    </div>
                                </div>
                                <div class="job-action">
                                    <div style="font-weight: 600; margin-bottom: 0.5rem; text-align: right;">${job.salary}</div>
                                    <button class="btn btn-primary apply-btn" data-job="${job.title}" data-company="${job.company}">Apply Now</button>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        </div>
    `;
    refreshIcons();
};

const renderPrep = () => {
    appContent.innerHTML = `
        <div class="container fade-in" style="padding-top: 100px;">
            <h1 style="margin-bottom: 2rem;">Preparation <span style="background: linear-gradient(to right, var(--primary), var(--secondary)); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">Hub</span></h1>
            <div class="prep-grid">
                <div class="topic-card">
                    <div class="topic-header">
                        <h2>Aptitude Round</h2>
                        <p>Sharpen your logical reasoning and quantitative skills.</p>
                    </div>
                    <div class="topic-content">
                        ${prepQuestions.aptitude.map(q => `
                            <div class="question-item">
                                <p><strong>Q:</strong> ${q.q}</p>
                                <p style="color: var(--text-muted); font-size: 0.9rem; margin-top: 0.5rem;"><strong>A:</strong> ${q.a}</p>
                                <span class="difficulty ${q.difficulty.toLowerCase()}" style="margin-top: 0.5rem; display: inline-block;">${q.difficulty}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
                <div class="topic-card">
                    <div class="topic-header" style="background: linear-gradient(135deg, #ec4899, #f43f5e);">
                        <h2>Technical Round</h2>
                        <p>Core CS concepts and language specifics.</p>
                    </div>
                    <div class="topic-content">
                        ${prepQuestions.technical.map(q => `
                            <div class="question-item">
                                <p><strong>Q:</strong> ${q.q}</p>
                                <p style="color: var(--text-muted); font-size: 0.9rem; margin-top: 0.5rem;"><strong>A:</strong> ${q.a}</p>
                                <span class="difficulty ${q.difficulty.toLowerCase()}" style="margin-top: 0.5rem; display: inline-block;">${q.difficulty}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
                <div class="topic-card">
                    <div class="topic-header" style="background: linear-gradient(135deg, #10b981, #06b6d4);">
                        <h2>DSA Concepts</h2>
                        <p>Data Structures and Algorithms for coding rounds.</p>
                    </div>
                    <div class="topic-content">
                        ${prepQuestions.dsa.map(q => `
                            <div class="question-item">
                                <p><strong>Q:</strong> ${q.q}</p>
                                <p style="color: var(--text-muted); font-size: 0.9rem; margin-top: 0.5rem;"><strong>A:</strong> ${q.a}</p>
                                <span class="difficulty ${q.difficulty.toLowerCase()}" style="margin-top: 0.5rem; display: inline-block;">${q.difficulty}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
                <div class="topic-card">
                    <div class="topic-header" style="background: linear-gradient(135deg, #f59e0b, #d97706);">
                        <h2>HR Round</h2>
                        <p>Master behavioral questions and soft skills.</p>
                    </div>
                    <div class="topic-content">
                        ${prepQuestions.hr.map(q => `
                            <div class="question-item">
                                <p><strong>Q:</strong> ${q.q}</p>
                                <p style="color: var(--text-muted); font-size: 0.9rem; margin-top: 0.5rem;"><strong>A:</strong> ${q.a}</p>
                                <span class="difficulty easy" style="margin-top: 0.5rem; display: inline-block;">Common</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        </div>
    `;
    refreshIcons();
};

const renderCompanies = () => {
    appContent.innerHTML = `
        <div class="container fade-in" style="padding-top: 100px;">
            <h1 style="margin-bottom: 2rem;">Company-wise <span style="background: linear-gradient(to right, var(--primary), var(--secondary)); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">Preparation</span></h1>
            <div class="prep-grid">
                ${companyPrep.map(company => `
                    <div class="topic-card">
                        <div class="topic-header" style="background: var(--bg-card); border-bottom: 2px solid var(--primary); color: white;">
                            <h2 style="color: var(--primary)">${company.name}</h2>
                        </div>
                        <div class="topic-content">
                            <div style="margin-bottom: 1.5rem;">
                                <h4 style="margin-bottom: 0.5rem;"><i data-lucide="book" style="width: 16px; vertical-align: middle;"></i> Syllabus</h4>
                                <p style="color: var(--text-muted); font-size: 0.95rem;">${company.syllabus}</p>
                            </div>
                            <div style="margin-bottom: 1.5rem;">
                                <h4 style="margin-bottom: 0.5rem;"><i data-lucide="layout" style="width: 16px; vertical-align: middle;"></i> Exam Pattern</h4>
                                <p style="color: var(--text-muted); font-size: 0.95rem;">${company.pattern}</p>
                            </div>
                            <div>
                                <h4 style="margin-bottom: 0.5rem;"><i data-lucide="user-check" style="width: 16px; vertical-align: middle;"></i> Eligibility</h4>
                                <p style="color: var(--text-muted); font-size: 0.95rem;">${company.eligibility}</p>
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
    refreshIcons();
};

const renderDSA = () => {
    appContent.innerHTML = `
        <div class="container fade-in" style="padding-top: 100px; margin-bottom: 4rem;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;">
                <h1>DSA Topic-wise <span style="background: linear-gradient(to right, var(--primary), var(--secondary)); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">Sheet</span></h1>
                <div class="tag" style="padding: 0.5rem 1rem; border-radius: 8px;">Total Solved: 0 / ${dsaSheet.length}</div>
            </div>
            
            <table class="dsa-table">
                <thead>
                    <tr>
                        <th>Status</th>
                        <th>Problem</th>
                        <th>Topic</th>
                        <th>Difficulty</th>
                        <th>Link</th>
                    </tr>
                </thead>
                <tbody>
                    ${dsaSheet.map(item => `
                        <tr>
                            <td><input type="checkbox"></td>
                            <td style="font-weight: 500;">${item.question}</td>
                            <td><span class="tag" style="font-size: 0.75rem;">${item.topic}</span></td>
                            <td><span class="difficulty ${item.difficulty.toLowerCase()}">${item.difficulty}</span></td>
                            <td><a href="${item.link}" target="_blank" style="color: var(--primary);"><i data-lucide="external-link" style="width: 18px;"></i></a></td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;
    refreshIcons();
};

// --- Routing ---

const navigateTo = (page) => {
    if (window.location.hash !== '#' + page) {
        window.location.hash = page;
    }
    switch (page) {
        case 'home': renderHome(); break;
        case 'jobs': renderJobs(); break;
        case 'prep': renderPrep(); break;
        case 'companies': renderCompanies(); break;
        case 'dsa': renderDSA(); break;
        default: renderHome();
    }
    window.scrollTo(0, 0);
};

// Exposse navigateTo to window for HTML onclick handlers
window.navigateTo = navigateTo;

// --- Initial Navigation set to bottom ---

// --- Authentication Logic ---

const authBtn = document.getElementById('auth-btn');
const authModal = document.getElementById('auth-modal');
const closeModal = document.querySelector('.close-modal');
const tabLogin = document.getElementById('tab-login');
const tabSignup = document.getElementById('tab-signup');
const signupFields = document.getElementById('signup-fields');
const authSubmit = document.getElementById('auth-submit');
const authForm = document.getElementById('auth-form');

let isLogin = true;

const toggleAuthMode = (login) => {
    isLogin = login;
    if (isLogin) {
        tabLogin.classList.add('active');
        tabSignup.classList.remove('active');
        signupFields.style.display = 'none';
        authSubmit.innerText = 'Sign In';
        document.getElementById('auth-switch-text').innerHTML = `Don't have an account? <a href="#" id="auth-switch">Sign Up</a>`;
    } else {
        tabSignup.classList.add('active');
        tabLogin.classList.remove('active');
        signupFields.style.display = 'block';
        authSubmit.innerText = 'Create Account';
        document.getElementById('auth-switch-text').innerHTML = `Already have an account? <a href="#" id="auth-switch">Login</a>`;
    }
    // Re-attach listener to the new link
    document.getElementById('auth-switch').addEventListener('click', (e) => {
        e.preventDefault();
        toggleAuthMode(!isLogin);
    });
};

if (authBtn) {
    authBtn.addEventListener('click', () => {
        authModal.classList.add('active');
    });
}

if (closeModal) {
    closeModal.addEventListener('click', () => {
        authModal.classList.remove('active');
    });
}

window.addEventListener('click', (e) => {
    if (e.target === authModal) {
        authModal.classList.remove('active');
    }
});

if (tabLogin) tabLogin.addEventListener('click', () => toggleAuthMode(true));
if (tabSignup) tabSignup.addEventListener('click', () => toggleAuthMode(false));

const initialSwitch = document.getElementById('auth-switch');
if (initialSwitch) {
    initialSwitch.addEventListener('click', (e) => {
        e.preventDefault();
        toggleAuthMode(!isLogin);
    });
}

if (authForm) {
    authForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const action = isLogin ? 'Logging in...' : 'Creating account...';
        authSubmit.innerText = action;
        authSubmit.disabled = true;

        setTimeout(() => {
            alert(isLogin ? 'Login successful!' : 'Account created successfully!');
            authSubmit.innerText = isLogin ? 'Sign In' : 'Create Account';
            authSubmit.disabled = false;
            authModal.classList.remove('active');
            authBtn.innerText = 'Profile';
        }, 1500);
    });
}

const googleAuthBtn = document.getElementById('google-auth-btn');
if (googleAuthBtn) {
    googleAuthBtn.addEventListener('click', () => {
        const originalContent = googleAuthBtn.innerHTML;
        googleAuthBtn.innerHTML = `Connecting to Google...`;
        googleAuthBtn.disabled = true;

        setTimeout(() => {
            alert('Connected to Google! Account created and logged in successfully.');
            googleAuthBtn.innerHTML = originalContent;
            googleAuthBtn.disabled = false;
            authModal.classList.remove('active');
            authBtn.innerText = 'Profile';
        }, 2000);
    });
}

// --- Theme Toggle Logic ---

const themeToggle = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');

const setTheme = (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);

    if (themeToggle && themeIcon) {
        if (theme === 'light') {
            themeIcon.setAttribute('data-lucide', 'sun');
        } else {
            themeIcon.setAttribute('data-lucide', 'moon');
        }

        // Refresh icons to show the new one
        if (window.lucide) {
            window.lucide.createIcons();
        }
    }
};

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
        setTheme(currentTheme === 'dark' ? 'light' : 'dark');
    });
}

// Initialize theme from local storage or default to dark
const savedTheme = localStorage.getItem('theme') || 'dark';
setTheme(savedTheme);

// --- Apply Now Logic ---

const applyModal = document.getElementById('apply-modal');
const closeApply = document.getElementById('close-apply');
const applyDone = document.getElementById('apply-done');
const applyJobTitle = document.getElementById('apply-job-title');

// Event delegation for dynamically rendered Apply buttons
document.addEventListener('click', (e) => {
    const applyBtn = e.target.closest('.apply-btn');
    if (applyBtn) {
        const job = applyBtn.getAttribute('data-job');
        const company = applyBtn.getAttribute('data-company');

        // Show loading state on button
        applyBtn.innerText = 'Applying...';
        applyBtn.disabled = true;

        setTimeout(() => {
            if (!applyModal || !applyJobTitle) {
                alert('Success! Applied to ' + job);
                return;
            }
            // Show success modal
            applyJobTitle.innerHTML = `Applied to <span>${job}</span> at ${company}!`;
            applyModal.classList.add('active');

            // Reset button
            applyBtn.innerText = 'Applied';
            applyBtn.classList.replace('btn-primary', 'btn-outline');

            refreshIcons();
        }, 1200);
    }
});

if (closeApply) {
    closeApply.addEventListener('click', () => applyModal.classList.remove('active'));
}

if (applyDone) {
    applyDone.addEventListener('click', () => applyModal.classList.remove('active'));
}

window.addEventListener('click', (e) => {
    if (e.target === applyModal) {
        applyModal.classList.remove('active');
    }
});

// --- Initialization ---

// Handle hash changes
window.addEventListener('hashchange', () => {
    const page = window.location.hash.slice(1) || 'home';
    navigateTo(page);
});

// Run initial navigation
const initialPage = window.location.hash.slice(1) || 'home';
navigateTo(initialPage);
