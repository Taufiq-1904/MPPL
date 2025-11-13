/* ==========================================
   TAB NAVIGATION
   ========================================== */

document.addEventListener('DOMContentLoaded', function() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    // Tab switching functionality
    tabButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const tabName = this.getAttribute('data-tab');
            
            // Remove active class from all tabs and contents
            tabButtons.forEach(b => b.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked button and corresponding content
            this.classList.add('active');
            document.getElementById(tabName).classList.add('active');
            
            // Log tab change
            console.log('📌 Tab switched to: ' + tabName);
        });
    });
    
    // Initialize app
    initializeApp();
});

/* ==========================================
   APP INITIALIZATION
   ========================================== */

function initializeApp() {
    console.log('🍽️ FoodMap System initialized successfully!');
    console.log('📊 Desain UI/UX, Database ERD, dan API Schema siap untuk dipelajari.');
    
    // Add interactive feedback to mockups
    document.querySelectorAll('.mockup').forEach(mockup => {
        mockup.addEventListener('mouseenter', function() {
            this.style.cursor = 'pointer';
        });
    });
}

/* ==========================================
   FORM SUBMISSION HANDLER
   ========================================== */

function handleFormSubmit(event) {
    event.preventDefault();
    
    // Get form data
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData);
    
    // Validate data
    if (!validateFormData(data)) {
        showNotification('⚠️ Silahkan isi semua field yang diperlukan!', 'warning');
        return;
    }
    
    // Log data
    console.log('📝 Form Data:', data);
    
    // Show success message
    showNotification('✅ Data berhasil disimpan!', 'success');
    
    // Reset form
    event.target.reset();
    
    // Simulate API call
    simulateApiCall(data);
}

/* ==========================================
   FORM VALIDATION
   ========================================== */

function validateFormData(data) {
    // Check if required fields are filled
    for (let key in data) {
        if (data[key] === '' || data[key] === null) {
            return false;
        }
    }
    return true;
}

/* ==========================================
   NOTIFICATION SYSTEM
   ========================================== */

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    
    // Set notification styles
    let bgColor = '#2196F3'; // info color
    if (type === 'success') bgColor = '#4CAF50';
    if (type === 'warning') bgColor = '#ff9800';
    if (type === 'error') bgColor = '#f44336';
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${bgColor};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        z-index: 9999;
        animation: slideIn 0.3s ease;
        max-width: 400px;
        font-weight: 600;
    `;
    
    notification.textContent = message;
    notification.classList.add('notification');
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.classList.add('removing');
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
    
    // Log notification
    console.log(`[${type.toUpperCase()}] ${message}`);
}

/* ==========================================
   SIMULATE API CALL
   ========================================== */

function simulateApiCall(data) {
    // Simulating API request
    const requestData = {
        method: 'POST',
        url: '/api/makanan',
        body: data,
        timestamp: new Date().toISOString()
    };
    
    console.log('📡 API Request:', requestData);
    
    // Simulate response
    setTimeout(() => {
        const response = {
            status: 'success',
            code: 201,
            message: 'Data berhasil ditambahkan',
            data: {
                id: Math.floor(Math.random() * 10000),
                ...data,
                created_at: new Date().toISOString()
            }
        };
        
        console.log('✅ API Response:', response);
    }, 500);
}

/* ==========================================
   ADD ANIMATION KEYFRAMES
   ========================================== */

function addAnimationKeyframes() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
        
        @keyframes fadeIn {
            from {
                opacity: 0;
                transform: translateY(10px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(style);
}

// Call animation setup on load
addAnimationKeyframes();

/* ==========================================
   UTILITY FUNCTIONS
   ========================================== */

// Format date
function formatDate(date) {
    return new Date(date).toLocaleDateString('id-ID', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// Format time
function formatTime(time) {
    return new Date(`2000-01-01T${time}`).toLocaleTimeString('id-ID', {
        hour: '2-digit',
        minute: '2-digit'
    });
}

// Get current timestamp
function getCurrentTimestamp() {
    return new Date().toISOString();
}

/* ==========================================
   LOCAL STORAGE HELPERS (for future use)
   ========================================== */

const StorageManager = {
    set: function(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
            console.log(`💾 Saved to storage: ${key}`);
            return true;
        } catch (e) {
            console.error('Storage error:', e);
            return false;
        }
    },
    
    get: function(key) {
        try {
            const value = localStorage.getItem(key);
            return value ? JSON.parse(value) : null;
        } catch (e) {
            console.error('Storage error:', e);
            return null;
        }
    },
    
    remove: function(key) {
        try {
            localStorage.removeItem(key);
            console.log(`🗑️ Removed from storage: ${key}`);
            return true;
        } catch (e) {
            console.error('Storage error:', e);
            return false;
        }
    },
    
    clear: function() {
        try {
            localStorage.clear();
            console.log('🧹 Storage cleared');
            return true;
        } catch (e) {
            console.error('Storage error:', e);
            return false;
        }
    }
};

/* ==========================================
   API REQUEST HELPER
   ========================================== */

const ApiClient = {
    baseURL: '/api',
    
    async request(method, endpoint, data = null) {
        try {
            const url = `${this.baseURL}${endpoint}`;
            const options = {
                method: method,
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${this.getToken()}`
                }
            };
            
            if (data) {
                options.body = JSON.stringify(data);
            }
            
            const response = await fetch(url, options);
            const result = await response.json();
            
            if (!response.ok) {
                throw new Error(result.message || 'API Error');
            }
            
            console.log(`✅ ${method} ${endpoint}:`, result);
            return result;
        } catch (error) {
            console.error(`❌ ${method} ${endpoint}:`, error);
            showNotification(`❌ Error: ${error.message}`, 'error');
            return null;
        }
    },
    
    get(endpoint) {
        return this.request('GET', endpoint);
    },
    
    post(endpoint, data) {
        return this.request('POST', endpoint, data);
    },
    
    put(endpoint, data) {
        return this.request('PUT', endpoint, data);
    },
    
    delete(endpoint) {
        return this.request('DELETE', endpoint);
    },
    
    getToken() {
        return StorageManager.get('auth_token') || '';
    },
    
    setToken(token) {
        StorageManager.set('auth_token', token);
    }
};

/* ==========================================
   EVENT LISTENERS FOR FORMS
   ========================================== */

document.addEventListener('submit', function(e) {
    if (e.target.tagName === 'FORM') {
        // Check if form has onsubmit handler
        if (e.target.getAttribute('onsubmit') === 'handleFormSubmit(event)') {
            handleFormSubmit(e);
        }
    }
});

/* ==========================================
   DEBUG MODE
   ========================================== */

window.FoodMapDebug = {
    showStoredData: function() {
        console.log('📦 Stored Data:', StorageManager);
    },
    
    clearStorage: function() {
        StorageManager.clear();
        showNotification('✅ Storage cleared!', 'success');
    },
    
    testNotification: function() {
        showNotification('🧪 This is a test notification!', 'info');
    },
    
    testApiCall: function(endpoint = '/makanan') {
        ApiClient.get(endpoint);
    },
    
    help: function() {
        console.log(`
        🍽️ FoodMap Debug Commands:
        - FoodMapDebug.showStoredData()     : Tampilkan data yang disimpan
        - FoodMapDebug.clearStorage()       : Hapus semua data storage
        - FoodMapDebug.testNotification()   : Test notification
        - FoodMapDebug.testApiCall()        : Test API call
        - FoodMapDebug.help()               : Tampilkan bantuan
        `);
    }
};

// Show debug info
console.log('🔧 Debug mode aktif. Ketik "FoodMapDebug.help()" untuk bantuan');
FoodMapDebug.help();