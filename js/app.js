// State Management
let resumeData = {
    personal: {
        name: '',
        title: '',
        email: '',
        phone: '',
        location: '',
        linkedin: '',
        github: '',
        photo: ''
    },
    summary: '',
    experience: [],
    education: [],
    skills: '',
    projects: [],
    languages: ''
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadFromLocalStorage();
    setupEventListeners();
    renderPreview();
    updateThemeIcon();
});

function setupEventListeners() {
    // Basic Inputs
    const basicInputs = {
        'input-name': 'name',
        'input-title': 'title',
        'input-email': 'email',
        'input-phone': 'phone',
        'input-location': 'location',
        'input-linkedin': 'linkedin',
        'input-github': 'github'
    };

    Object.entries(basicInputs).forEach(([id, key]) => {
        const el = document.getElementById(id);
        if (el) {
            el.addEventListener('input', (e) => {
                resumeData.personal[key] = e.target.value;
                onDataChange();
            });
        }
    });

    document.getElementById('input-summary').addEventListener('input', (e) => {
        resumeData.summary = e.target.value;
        onDataChange();
    });

    document.getElementById('input-skills').addEventListener('input', (e) => {
        resumeData.skills = e.target.value;
        onDataChange();
    });

    document.getElementById('input-languages').addEventListener('input', (e) => {
        resumeData.languages = e.target.value;
        onDataChange();
    });

    // Template Selector
    document.getElementById('template-select').addEventListener('change', (e) => {
        const preview = document.getElementById('resume-preview');
        preview.className = `preview-container ${e.target.value}-template`;
        localStorage.setItem('resume-template', e.target.value);
    });

    // Theme Toggle
    document.getElementById('theme-toggle').addEventListener('click', toggleTheme);

    // Reset
    document.getElementById('reset-btn').addEventListener('click', resetResume);

    // Profile Photo
    document.getElementById('profile-photo-input').addEventListener('change', handlePhotoUpload);
}

function onDataChange() {
    saveToLocalStorage();
    renderPreview();
}

// Section Toggles
function toggleSection(id) {
    const el = document.getElementById(id);
    const parent = el.closest('.form-section');
    const chevron = parent.querySelector('.lucide-chevron-down');
    
    if (el.style.display === 'none') {
        el.style.display = 'block';
        if (chevron) chevron.style.transform = 'rotate(0deg)';
    } else {
        el.style.display = 'none';
        if (chevron) chevron.style.transform = 'rotate(-90deg)';
    }
}

// Dynamic List Management (Experience)
function addExperience(event) {
    if (event) event.stopPropagation();
    const id = Date.now();
    resumeData.experience.push({
        id,
        company: '',
        role: '',
        duration: '',
        description: ''
    });
    renderDynamicForms();
}

function removeExperience(id) {
    resumeData.experience = resumeData.experience.filter(item => item.id !== id);
    renderDynamicForms();
    onDataChange();
}

// Dynamic List Management (Education)
function addEducation(event) {
    if (event) event.stopPropagation();
    const id = Date.now();
    resumeData.education.push({
        id,
        school: '',
        degree: '',
        year: '',
        percentage: '',
        description: ''
    });
    renderDynamicForms();
}

function removeEducation(id) {
    resumeData.education = resumeData.education.filter(item => item.id !== id);
    renderDynamicForms();
    onDataChange();
}

// Dynamic List Management (Projects)
function addProject(event) {
    if (event) event.stopPropagation();
    const id = Date.now();
    resumeData.projects.push({
        id,
        title: '',
        link: '',
        description: ''
    });
    renderDynamicForms();
}

function removeProject(id) {
    resumeData.projects = resumeData.projects.filter(item => item.id !== id);
    renderDynamicForms();
    onDataChange();
}

// Render Form Inputs for dynamic sections
function renderDynamicForms() {
    // Experience
    const expContainer = document.getElementById('experience-form');
    expContainer.innerHTML = '';
    resumeData.experience.forEach(item => {
        const div = document.createElement('div');
        div.className = 'list-item glass';
        div.innerHTML = `
            <i data-lucide="x" class="remove-btn" onclick="removeExperience(${item.id})"></i>
            <div class="input-group">
                <input type="text" placeholder="Company" value="${item.company}" oninput="updateDynamicItem('experience', ${item.id}, 'company', this.value)">
            </div>
            <div class="input-group">
                <input type="text" placeholder="Role" value="${item.role}" oninput="updateDynamicItem('experience', ${item.id}, 'role', this.value)">
            </div>
            <div class="input-group">
                <input type="text" placeholder="Duration (e.g. 2020 - Present)" value="${item.duration}" oninput="updateDynamicItem('experience', ${item.id}, 'duration', this.value)">
            </div>
            <div class="input-group">
                <textarea placeholder="Description" rows="3" oninput="updateDynamicItem('experience', ${item.id}, 'description', this.value)">${item.description}</textarea>
            </div>
            <div class="analysis-btn-group">
                <button class="btn btn-outline btn-sm" onclick="improveDynamicContent('experience', ${item.id})">
                    <i data-lucide="sparkles"></i> Improve
                </button>
            </div>
        `;
        expContainer.appendChild(div);
    });

    // Education
    const eduContainer = document.getElementById('education-form');
    eduContainer.innerHTML = '';
    resumeData.education.forEach(item => {
        const div = document.createElement('div');
        div.className = 'list-item glass';
        div.innerHTML = `
            <i data-lucide="x" class="remove-btn" onclick="removeEducation(${item.id})"></i>
            <div class="input-group">
                <input type="text" placeholder="School/University" value="${item.school}" oninput="updateDynamicItem('education', ${item.id}, 'school', this.value)">
            </div>
            <div class="input-group">
                <input type="text" placeholder="Degree" value="${item.degree}" oninput="updateDynamicItem('education', ${item.id}, 'degree', this.value)">
            </div>
            <div class="input-group">
                <input type="text" placeholder="Year" value="${item.year}" oninput="updateDynamicItem('education', ${item.id}, 'year', this.value)">
            </div>
            <div class="input-group">
                <input type="text" placeholder="Percentage / CGPA" value="${item.percentage || ''}" oninput="updateDynamicItem('education', ${item.id}, 'percentage', this.value)">
            </div>
        `;
        eduContainer.appendChild(div);
    });

    // Projects
    const projContainer = document.getElementById('projects-form');
    projContainer.innerHTML = '';
    resumeData.projects.forEach(item => {
        const div = document.createElement('div');
        div.className = 'list-item glass';
        div.innerHTML = `
            <i data-lucide="x" class="remove-btn" onclick="removeProject(${item.id})"></i>
            <div class="input-group">
                <input type="text" placeholder="Project Title" value="${item.title}" oninput="updateDynamicItem('projects', ${item.id}, 'title', this.value)">
            </div>
            <div class="input-group">
                <input type="text" placeholder="Link" value="${item.link}" oninput="updateDynamicItem('projects', ${item.id}, 'link', this.value)">
            </div>
            <div class="input-group">
                <textarea placeholder="Description" rows="3" oninput="updateDynamicItem('projects', ${item.id}, 'description', this.value)">${item.description}</textarea>
            </div>
        `;
        projContainer.appendChild(div);
    });

    lucide.createIcons();
}

function updateDynamicItem(type, id, key, value) {
    const arr = resumeData[type];
    const item = arr.find(i => i.id === id);
    if (item) {
        item[key] = value;
        onDataChange();
    }
}

// Render Preview HTML
function renderPreview() {
    const preview = document.getElementById('resume-preview');
    const template = document.getElementById('template-select').value;
    
    let html = '';

    if (template === 'modern') {
        html = `
            <div class="sidebar-left">
                ${resumeData.personal.photo ? `<img src="${resumeData.personal.photo}" class="profile-img-preview">` : ''}
                <h3>Contact</h3>
                <div class="contact-info-vertical" style="font-size: 0.85rem;">
                    <p><b>Email:</b> ${resumeData.personal.email}</p>
                    <p><b>Phone:</b> ${resumeData.personal.phone}</p>
                    <p><b>Location:</b> ${resumeData.personal.location}</p>
                    <p><b>LinkedIn:</b> ${resumeData.personal.linkedin}</p>
                    <p><b>GitHub:</b> ${resumeData.personal.github}</p>
                </div>
                <h3>Skills</h3>
                <p style="font-size: 0.9rem;">${resumeData.skills}</p>
                <h3>Languages</h3>
                <p style="font-size: 0.9rem;">${resumeData.languages}</p>
            </div>
            <div class="main-right">
                <h1>${resumeData.personal.name || 'Your Name'}</h1>
                <h2>${resumeData.personal.title || 'Professional Title'}</h2>
                <h3>Profile</h3>
                <div class="section-content"><p>${resumeData.summary}</p></div>
                <h3>Experience</h3>
                <div class="section-content">
                    ${resumeData.experience.map(exp => `
                        <div class="content-item">
                            <div class="item-header"><span>${exp.company}</span><span>${exp.duration}</span></div>
                            <div class="item-sub"><span>${exp.role}</span></div>
                            <div class="item-desc">${exp.description}</div>
                        </div>
                    `).join('')}
                </div>
                <h3>Education</h3>
                <div class="section-content">
                    ${resumeData.education.map(edu => `
                        <div class="content-item">
                            <div class="item-header"><span>${edu.school}</span><span>${edu.year}</span></div>
                            <div class="item-sub"><span>${edu.degree}${edu.percentage ? ` • ${edu.percentage}` : ''}</span></div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    } else if (template === 'classic') {
        html = `
            <h1>${resumeData.personal.name || 'Your Name'}</h1>
            <h2>${resumeData.personal.title || 'Professional Title'}</h2>
            <div class="contact-info">
                <span>${resumeData.personal.email}</span> | <span>${resumeData.personal.phone}</span> | <span>${resumeData.personal.location}</span>
            </div>
            <h3>Summary</h3>
            <p>${resumeData.summary}</p>
            <h3>Work Experience</h3>
            ${resumeData.experience.map(exp => `
                <div class="content-item">
                    <div class="item-header"><span>${exp.company}</span><span>${exp.duration}</span></div>
                    <div class="item-sub"><span>${exp.role}</span></div>
                    <div class="item-desc">${exp.description}</div>
                </div>
            `).join('')}
            <h3>Education</h3>
            ${resumeData.education.map(edu => `
                <div class="content-item">
                    <div class="item-header"><span>${edu.school}</span><span>${edu.year}</span></div>
                    <div class="item-sub"><span>${edu.degree}${edu.percentage ? ` • ${edu.percentage}` : ''}</span></div>
                </div>
            `).join('')}
            <h3>Skills</h3>
            <p>${resumeData.skills}</p>
        `;
    } else {
        // Creative
        html = `
            <div class="header-accent">
                ${resumeData.personal.photo ? `<img src="${resumeData.personal.photo}" style="width:100px; height:100px; border-radius:12px; object-fit:cover;">` : ''}
                <div>
                    <h1>${resumeData.personal.name || 'Your Name'}</h1>
                    <h2 style="color:#eee;">${resumeData.personal.title || 'Professional Title'}</h2>
                    <div class="contact-info" style="color:white; margin-top:10px;">
                        <span>${resumeData.personal.email}</span> <span>•</span> <span>${resumeData.personal.location}</span>
                    </div>
                </div>
            </div>
            <div class="content-body">
                <div class="full-width">
                    <h3>About Me</h3>
                    <p>${resumeData.summary}</p>
                </div>
                <div>
                    <h3>Experience</h3>
                    ${resumeData.experience.map(exp => `
                        <div class="content-item">
                            <div class="item-header"><span>${exp.company}</span></div>
                            <div class="item-sub"><span>${exp.role} | ${exp.duration}</span></div>
                            <div class="item-desc">${exp.description}</div>
                        </div>
                    `).join('')}
                </div>
                <div>
                    <h3>Skills</h3>
                    <p>${resumeData.skills}</p>
                    <h3>Education</h3>
                    ${resumeData.education.map(edu => `
                        <div class="content-item">
                            <div class="item-header"><span>${edu.school}</span></div>
                            <div class="item-sub"><span>${edu.degree}${edu.percentage ? ` | ${edu.percentage}` : ''}</span></div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }

    preview.innerHTML = html;
}

// Profile Photo Handler
function handlePhotoUpload(e) {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(event) {
            resumeData.personal.photo = event.target.result;
            onDataChange();
        };
        reader.readAsDataURL(file);
    }
}

// Persistence
function saveToLocalStorage() {
    localStorage.setItem('resume-data', JSON.stringify(resumeData));
}

function loadFromLocalStorage() {
    const saved = localStorage.getItem('resume-data');
    if (saved) {
        resumeData = JSON.parse(saved);
        // Populate static inputs
        document.getElementById('input-name').value = resumeData.personal.name || '';
        document.getElementById('input-title').value = resumeData.personal.title || '';
        document.getElementById('input-email').value = resumeData.personal.email || '';
        document.getElementById('input-phone').value = resumeData.personal.phone || '';
        document.getElementById('input-location').value = resumeData.personal.location || '';
        document.getElementById('input-linkedin').value = resumeData.personal.linkedin || '';
        document.getElementById('input-github').value = resumeData.personal.github || '';
        document.getElementById('input-summary').value = resumeData.summary || '';
        document.getElementById('input-skills').value = resumeData.skills || '';
        document.getElementById('input-languages').value = resumeData.languages || '';
        
        renderDynamicForms();
    }
    
    const savedTemplate = localStorage.getItem('resume-template');
    if (savedTemplate) {
        document.getElementById('template-select').value = savedTemplate;
        document.getElementById('resume-preview').className = `preview-container ${savedTemplate}-template`;
    }
}

function resetResume() {
    if (confirm('Are you sure you want to reset? All data will be lost.')) {
        localStorage.clear();
        location.reload();
    }
}

// Theme Management
function toggleTheme() {
    const html = document.documentElement;
    const isDark = html.getAttribute('data-theme') === 'dark';
    const newTheme = isDark ? 'light' : 'dark';
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon();
}

function updateThemeIcon() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const icon = document.querySelector('#theme-toggle i');
    if (icon) {
        icon.setAttribute('data-lucide', isDark ? 'sun' : 'moon');
        lucide.createIcons();
    }
}

// AI Analysis Features
const API_BASE_URL = 'http://localhost:5000/api';

async function improveContent(section) {
    const text = section === 'summary' ? resumeData.summary : ''; // Expand for others as needed
    if (!text) return alert('Please enter some text first');

    const originalBtn = event.target.closest('button');
    const originalHTML = originalBtn.innerHTML;
    originalBtn.innerHTML = '<i data-lucide="loader" class="animate-spin"></i> Improving...';
    lucide.createIcons();

    try {
        const response = await fetch(`${API_BASE_URL}/improve-content`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ text, section })
        });
        const data = await response.json();

        if (data.error && !data.simulated) {
            alert(data.error);
        } else {
            showAIModal(text, data.improvedText, section);
        }
    } catch (err) {
        console.error(err);
        alert('Could not connect to AI server. Make sure it is running on port 5000.');
    } finally {
        originalBtn.innerHTML = originalHTML;
        lucide.createIcons();
    }
}

async function checkPlagiarism(section) {
    const text = section === 'summary' ? resumeData.summary : '';
    if (!text) return alert('Please enter some text first');

    try {
        const response = await fetch(`${API_BASE_URL}/check-plagiarism`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ text })
        });
        const data = await response.json();
        showPlagiarismPanel(data);
    } catch (err) {
        console.error(err);
        alert('Could not connect to analysis server.');
    }
}

// Modal Management
function showAIModal(original, improved, section, id = null) {
    document.getElementById('ai-modal').style.display = 'flex';
    document.getElementById('original-text-display').innerText = original;
    document.getElementById('improved-text-display').innerText = improved;
    
    document.getElementById('accept-ai-btn').onclick = () => {
        if (section === 'summary') {
            resumeData.summary = improved;
            document.getElementById('input-summary').value = improved;
        } else if (id !== null) {
            const arr = resumeData[section];
            const item = arr.find(i => i.id === id);
            if (item) {
                if (section === 'experience') item.description = improved;
                if (section === 'projects') item.description = improved;
                // Add more mappings if needed
                renderDynamicForms();
            }
        }
        onDataChange();
        closeModal();
    };
}

function closeModal() {
    document.getElementById('ai-modal').style.display = 'none';
}

function showPlagiarismPanel(data) {
    const panel = document.getElementById('plagiarism-panel');
    panel.style.display = 'block';
    document.getElementById('plagiarism-score').innerText = `${data.score}%`;
    
    const details = document.getElementById('plagiarism-details');
    if (data.foundPhrases && data.foundPhrases.length > 0) {
        details.innerHTML = `
            <p style="margin-bottom: 0.5rem; font-weight: 600;">Detected Clichés/Matches:</p>
            <ul style="padding-left: 1.2rem; font-size: 0.85rem; color: #f43f5e;">
                ${data.foundPhrases.map(p => `<li>"${p}"</li>`).join('')}
            </ul>
        `;
    } else {
        details.innerHTML = '<p style="color: #10b981;">Your content is 100% original and professional!</p>';
    }
}

function closePlagiarismPanel() {
    document.getElementById('plagiarism-panel').style.display = 'none';
}

async function improveDynamicContent(type, id) {
    const arr = resumeData[type];
    const item = arr.find(i => i.id === id);
    if (!item) return;

    const text = item.description || item.school || ''; // Adapt based on type
    if (!text) return alert('Please enter some text in the description first');

    const originalBtn = event.target.closest('button');
    const originalHTML = originalBtn.innerHTML;
    originalBtn.innerHTML = '<i data-lucide="loader" class="animate-spin"></i> Improving...';
    lucide.createIcons();

    try {
        const response = await fetch(`${API_BASE_URL}/improve-content`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ text, section: type })
        });
        const data = await response.json();

        if (data.error && !data.simulated) {
            alert(data.error);
        } else {
            showAIModal(text, data.improvedText, type, id);
        }
    } catch (err) {
        console.error(err);
        alert('Could not connect to AI server.');
    } finally {
        originalBtn.innerHTML = originalHTML;
        lucide.createIcons();
    }
}
