// Open House Evaluator App
const SUPABASE_URL = 'YOUR_SUPABASE_URL';
const SUPABASE_KEY = 'YOUR_SUPABASE_KEY';

// Initialize Supabase
let supabase;
try {
    supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
} catch (e) {
    console.log('Supabase not configured yet');
}

// App State
const state = {
    currentUser: null,
    properties: [],
    config: {
        'horizontal-cracks': 'dealbreaker',
        'ceiling-stains': 'dealbreaker',
        'electrical-capacity': 'important',
        'roof-age': 'important',
        'hvac-age': 'important',
        'floors-level': 'important',
        'doors-stick': 'important',
        'neighborhood': 'important',
        'noise-level': 'minor',
    },
    currentFormData: {}
};

// DOM Elements
const screens = {
    auth: document.getElementById('auth-screen'),
    home: document.getElementById('home-screen'),
    form: document.getElementById('property-form-screen'),
    config: document.getElementById('config-screen')
};

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    initAuth();
    initNavigation();
    initFormHandlers();
    initConfig();
    loadConfig();
});

// Auth
function initAuth() {
    const loginBtn = document.getElementById('login-btn');
    if (loginBtn) {
        loginBtn.addEventListener('click', async () => {
            // For now, just simulate login
            // In production: supabase.auth.signInWithOAuth({ provider: 'google' })
            state.currentUser = { email: 'user@example.com' };
            showScreen('home');
            loadProperties();
        });
    }
    
    // Check existing session
    checkSession();
}

async function checkSession() {
    if (!supabase) return;
    const { data: { session } } = await supabase.auth.getSession();
    if (session) {
        state.currentUser = session.user;
        showScreen('home');
        loadProperties();
    }
}

// Navigation
function initNavigation() {
    // Bottom nav
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const tab = btn.dataset.tab;
            if (tab === 'properties') {
                showScreen('home');
            } else if (tab === 'config') {
                showScreen('config');
                renderConfig();
            }
            
            // Update active state
            document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });
    
    // Add property button
    const addBtn = document.getElementById('add-property-btn');
    if (addBtn) {
        addBtn.addEventListener('click', () => {
            resetForm();
            showScreen('form');
        });
    }
    
    // Back button
    document.querySelector('.btn-back')?.addEventListener('click', () => {
        showScreen('home');
    });
}

function showScreen(screenName) {
    Object.values(screens).forEach(screen => {
        screen.classList.add('hidden');
    });
    screens[screenName].classList.remove('hidden');
}

// Form Handlers
function initFormHandlers() {
    // Binary toggles
    document.querySelectorAll('.binary-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const parent = btn.closest('.binary-toggle');
            parent.querySelectorAll('.binary-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });
    
    // Multi toggles
    document.querySelectorAll('.toggle').forEach(btn => {
        btn.addEventListener('click', () => {
            btn.classList.toggle('active');
            calculateScore();
        });
    });
    
    // Rating buttons
    document.querySelectorAll('.rate-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const parent = btn.closest('.rating');
            parent.querySelectorAll('.rate-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });
    
    // Gut feeling
    document.querySelectorAll('.gut-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.gut-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            state.currentFormData.gutFeeling = btn.textContent;
        });
    });
    
    // Stars
    document.querySelectorAll('.star').forEach((star, idx) => {
        star.addEventListener('click', () => {
            const parent = star.closest('.star-rating');
            parent.querySelectorAll('.star').forEach((s, i) => {
                if (i <= idx) {
                    s.textContent = '★';
                    s.classList.add('active');
                } else {
                    s.textContent = '☆';
                    s.classList.remove('active');
                }
            });
            parent.dataset.value = idx + 1;
            calculateScore();
        });
    });
    
    // Photo upload
    const photoInput = document.getElementById('photos');
    if (photoInput) {
        photoInput.addEventListener('change', handlePhotoUpload);
    }
    
    // Form submit
    const form = document.getElementById('property-form');
    if (form) {
        form.addEventListener('submit', handleFormSubmit);
    }
}

function handlePhotoUpload(e) {
    const files = e.target.files;
    const preview = document.getElementById('photo-preview');
    
    Array.from(files).forEach(file => {
        const reader = new FileReader();
        reader.onload = (e) => {
            const img = document.createElement('img');
            img.src = e.target.result;
            preview.appendChild(img);
        };
        reader.readAsDataURL(file);
    });
}

async function handleFormSubmit(e) {
    e.preventDefault();
    
    const formData = collectFormData();
    formData.score = calculateScore();
    formData.createdAt = new Date().toISOString();
    
    // Save to Supabase
    if (supabase) {
        const { data, error } = await supabase
            .from('properties')
            .insert([formData]);
        
        if (error) {
            console.error('Error saving:', error);
            alert('Error saving property');
            return;
        }
    }
    
    // Also save locally
    state.properties.push(formData);
    localStorage.setItem('properties', JSON.stringify(state.properties));
    
    showScreen('home');
    renderProperties();
}

function collectFormData() {
    return {
        address: document.getElementById('prop-address')?.value,
        price: parseInt(document.getElementById('prop-price')?.value) || 0,
        sqft: parseInt(document.getElementById('prop-sqft')?.value) || 0,
        lot: document.getElementById('prop-lot')?.value,
        beds: parseInt(document.getElementById('prop-beds')?.value) || 0,
        baths: parseInt(document.getElementById('prop-baths')?.value) || 0,
        electricalCapacity: document.getElementById('electrical-capacity')?.value,
        roofAge: document.getElementById('roof-age')?.value,
        hvacAge: document.getElementById('hvac-age')?.value,
        horizontalCracks: getBinaryValue('foundation', 'horizontal-cracks'),
        verticalCracks: getBinaryValue('foundation', 'vertical-cracks'),
        floorsLevel: getBinaryValue('floors', 'floors-level'),
        ceilingStains: getBinaryValue('water', 'ceiling-stains'),
        doorsStick: getBinaryValue('doors', 'doors-stick'),
        windowsCondition: document.getElementById('windows-condition')?.value,
        neighborhoodRating: document.querySelector('[data-field="neighborhood"]')?.dataset.value,
        noiseLevel: document.getElementById('noise-level')?.value,
        commuteTime: document.getElementById('commute-time')?.value,
        notes: document.getElementById('notes')?.value,
        gutFeeling: state.currentFormData.gutFeeling,
    };
}

function getBinaryValue(section, name) {
    const btn = document.querySelector(`[data-check="${name}"].active, .checklist-item:has(label:contains("${name}")) .binary-btn.active`);
    return btn ? btn.dataset.val : null;
}

// Scoring Logic
function calculateScore() {
    let score = 50; // Start at 50
    const config = state.config;
    
    // Check dealbreakers
    const dealbreakers = [];
    
    if (config['horizontal-cracks'] === 'dealbreaker') {
        const hasCracks = document.querySelector('[data-check="foundation-horizontal"]')?.classList.contains('active');
        if (hasCracks) dealbreakers.push('Horizontal foundation cracks');
    }
    
    if (config['ceiling-stains'] === 'dealbreaker') {
        const hasStains = document.querySelector('[data-check="ceiling-stains"]')?.classList.contains('active');
        if (hasStains) dealbreakers.push('Ceiling stains');
    }
    
    if (dealbreakers.length > 0) {
        score = 0;
    } else {
        // Electrical
        const elecCap = document.getElementById('electrical-capacity')?.value;
        if (elecCap === '200') score += 10;
        else if (elecCap === '150') score += 5;
        else if (elecCap === '100') score -= 5;
        
        // Roof
        const roofAge = document.getElementById('roof-age')?.value;
        if (roofAge === 'new') score += 10;
        else if (roofAge === 'good') score += 5;
        else if (roofAge === 'old') score -= 5;
        else if (roofAge === 'replace') score -= 15;
        
        // HVAC
        const hvacAge = document.getElementById('hvac-age')?.value;
        if (hvacAge === 'new') score += 10;
        else if (hvacAge === 'good') score += 5;
        else if (hvacAge === 'old') score -= 5;
        else if (hvacAge === 'replace') score -= 15;
        
        // Floors level
        const floorsLevel = document.querySelector('[data-check="floors-level"]')?.classList.contains('active');
        if (floorsLevel) score += 5;
        else score -= 10;
        
        // Windows
        const windows = document.getElementById('windows-condition')?.value;
        if (windows === 'new') score += 5;
        else if (windows === 'replace') score -= 5;
        
        // Neighborhood
        const neighborhood = document.querySelector('[data-field="neighborhood"]')?.dataset.value;
        if (neighborhood) {
            score += (parseInt(neighborhood) - 3) * 3;
        }
        
        // Gut feeling bonus
        const gut = state.currentFormData.gutFeeling;
        if (gut?.includes('😍')) score += 10;
        else if (gut?.includes('🙂')) score += 5;
        else if (gut?.includes('🚫')) score = Math.min(score, 30);
    }
    
    score = Math.max(0, Math.min(100, score));
    
    // Update display
    const scoreEl = document.getElementById('calculated-score');
    if (scoreEl) {
        scoreEl.textContent = score;
    }
    
    return score;
}

// Properties List
async function loadProperties() {
    if (supabase) {
        const { data, error } = await supabase
            .from('properties')
            .select('*')
            .order('created_at', { ascending: false });
        
        if (data) {
            state.properties = data;
        }
    } else {
        // Load from localStorage
        const saved = localStorage.getItem('properties');
        if (saved) {
            state.properties = JSON.parse(saved);
        }
    }
    
    renderProperties();
}

function renderProperties() {
    const container = document.getElementById('properties-list');
    if (!container) return;
    
    if (state.properties.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">🏠</div>
                <h3>No properties yet</h3>
                <p>Tap + to add your first open house</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = state.properties.map(prop => `
        <div class="property-card" onclick="viewProperty('${prop.id}')">
            <h3>${prop.address || 'Unknown Address'}</h3>
            <div class="property-meta">
                $${prop.price?.toLocaleString() || 'N/A'} • ${prop.beds || 0}bd/${prop.baths || 0}ba • ${prop.sqft?.toLocaleString() || '?'} sqft
            </div>
            <span class="property-score ${getScoreClass(prop.score)}">
                ${prop.score || '--'}/100
            </span>
        </div>
    `).join('');
}

function getScoreClass(score) {
    if (!score) return '';
    if (score >= 70) return 'score-high';
    if (score >= 40) return 'score-med';
    return 'score-low';
}

// Config Screen
function initConfig() {
    // Config will be loaded from Supabase or localStorage
}

function loadConfig() {
    const saved = localStorage.getItem('scoring-config');
    if (saved) {
        state.config = JSON.parse(saved);
    }
}

function renderConfig() {
    const container = document.getElementById('config-list');
    if (!container) return;
    
    const configItems = [
        { key: 'horizontal-cracks', label: 'Horizontal Foundation Cracks', default: 'dealbreaker' },
        { key: 'ceiling-stains', label: 'Ceiling Water Stains', default: 'dealbreaker' },
        { key: 'electrical-capacity', label: 'Electrical Capacity', default: 'important' },
        { key: 'roof-age', label: 'Roof Age/Condition', default: 'important' },
        { key: 'hvac-age', label: 'HVAC Age/Condition', default: 'important' },
        { key: 'floors-level', label: 'Floors Level (Marble Test)', default: 'important' },
        { key: 'doors-stick', label: 'Doors/Windows Stick', default: 'important' },
        { key: 'neighborhood', label: 'Neighborhood Rating', default: 'important' },
        { key: 'noise-level', label: 'Noise Level', default: 'minor' },
    ];
    
    container.innerHTML = configItems.map(item => `
        <div class="config-item">
            <label>${item.label}</label>
            <select class="priority-select" data-config="${item.key}">
                <option value="dealbreaker" ${state.config[item.key] === 'dealbreaker' ? 'selected' : ''}>🚫 Dealbreaker</option>
                <option value="important" ${state.config[item.key] === 'important' ? 'selected' : ''}>⚠️ Important</option>
                <option value="minor" ${state.config[item.key] === 'minor' ? 'selected' : ''}>✓ Minor</option>
            </select>
        </div>
    `).join('');
    
    // Add change handlers
    container.querySelectorAll('.priority-select').forEach(select => {
        select.addEventListener('change', (e) => {
            const key = e.target.dataset.config;
            state.config[key] = e.target.value;
            localStorage.setItem('scoring-config', JSON.stringify(state.config));
        });
    });
}

function resetForm() {
    document.getElementById('property-form')?.reset();
    document.querySelectorAll('.active').forEach(el => el.classList.remove('active'));
    document.getElementById('photo-preview').innerHTML = '';
    document.getElementById('calculated-score').textContent = '--';
    state.currentFormData = {};
}

function viewProperty(id) {
    // TODO: Show property detail view
    console.log('View property:', id);
}

// Export for testing
window.app = { state, calculateScore };
