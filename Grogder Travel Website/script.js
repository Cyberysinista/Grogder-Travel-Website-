// Mobile Navigation
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// Email validation helper
function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Toggle custom destination input
const destinationSelect = document.getElementById('book-destination');
const customGroup = document.getElementById('custom-destination-group');
const customInput = document.getElementById('custom-destination');

if (destinationSelect) {
    destinationSelect.addEventListener('change', function() {
        if (this.value === 'other') {
            customGroup.classList.remove('hidden');
            customInput.setAttribute('required', 'required');
        } else {
            customGroup.classList.add('hidden');
            customInput.removeAttribute('required');
        }
    });
}

// Contact form with validation
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        const emailError = document.getElementById('emailError');
        
        if (!isValidEmail(email)) {
            emailError.textContent = 'Please enter a valid email address.';
            return;
        } else {
            emailError.textContent = '';
        }
        
        const formData = {
            name: document.getElementById('name').value,
            email: email,
            destination: document.getElementById('destination').value,
            travelDate: document.getElementById('travel-date').value,
            message: document.getElementById('message').value
        };
        
        try {
            const result = await window.backendAPI.submitContact(formData);
            alert(result.message);
            contactForm.reset();
        } catch (error) {
            alert('Error submitting form. Please try again.');
        }
    });
}

// Booking form
const bookingForm = document.getElementById('bookingForm');
if (bookingForm) {
    bookingForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Simple validation
        const email = document.getElementById('book-email').value;
        const emailError = document.getElementById('bookEmailError');
        if (!isValidEmail(email)) {
            emailError.textContent = 'Please enter a valid email address.';
            return;
        } else {
            emailError.textContent = '';
        }
        
        const startDate = document.getElementById('book-start').value;
        const endDate = document.getElementById('book-end').value;
        if (new Date(startDate) >= new Date(endDate)) {
            alert('End date must be after start date.');
            return;
        }
        
        // Determine destination value
        let destination = destinationSelect.value;
        if (destination === 'other') {
            destination = customInput.value.trim();
            if (!destination) {
                alert('Please specify your destination.');
                return;
            }
        }
        
        const formData = {
            name: document.getElementById('book-name').value,
            email: email,
            phone: document.getElementById('book-phone').value,
            destination: destination,
            startDate: startDate,
            endDate: endDate,
            adults: document.getElementById('book-adults').value,
            children: document.getElementById('book-children').value,
            requests: document.getElementById('book-requests').value
        };
        
        try {
            const result = await window.backendAPI.submitBooking(formData);
            alert(result.message);
            bookingForm.reset();
            // Hide custom destination field if it was shown
            customGroup.classList.add('hidden');
            customInput.removeAttribute('required');
            destinationSelect.value = '';
        } catch (error) {
            alert('Error submitting booking. Please try again.');
        }
    });
}

// Newsletter form with validation
const newsletterForm = document.getElementById('newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('newsletter-email').value;
        const newsletterError = document.getElementById('newsletterError');
        
        if (!isValidEmail(email)) {
            newsletterError.textContent = 'Please enter a valid email address.';
            return;
        } else {
            newsletterError.textContent = '';
        }
        
        alert(`Thank you for subscribing with ${email}!`);
        newsletterForm.reset();
    });
}

// Set minimum date for travel dates to today
const travelDate = document.getElementById('travel-date');
if (travelDate) {
    const today = new Date().toISOString().split('T')[0];
    travelDate.min = today;
}

const bookStart = document.getElementById('book-start');
const bookEnd = document.getElementById('book-end');
if (bookStart && bookEnd) {
    const today = new Date().toISOString().split('T')[0];
    bookStart.min = today;
    bookEnd.min = today;
}

// Backend simulation (placed on window for global access)
(function() {
    // Simple backend simulation with JMD added
    const exchangeRates = {
        USD: 1,
        EUR: 0.92,
        GBP: 0.79,
        JPY: 150.25,
        CAD: 1.35,
        AUD: 1.52,
        CHF: 0.88,
        CNY: 7.18,
        INR: 83.12,
        MXN: 17.05,
        JMD: 155.00   // Jamaican Dollar
    };

    const bookings = [];
    const contactSubmissions = [];

    // Admin credentials (stored in localStorage for persistence)
    let adminCredentials = {
        username: 'admin',
        password: 'admin123'
    };

    // Load from localStorage if available
    const stored = localStorage.getItem('adminCredentials');
    if (stored) {
        try {
            adminCredentials = JSON.parse(stored);
        } catch (e) {
            // ignore
        }
    }

    window.backendAPI = {
        convertCurrency: async (from, to, amount) => {
            await new Promise(resolve => setTimeout(resolve, 300));
            
            const fromRate = exchangeRates[from];
            const toRate = exchangeRates[to];
            
            if (!fromRate || !toRate) {
                throw new Error('Invalid currency code');
            }
            
            const rate = toRate / fromRate;
            const convertedAmount = amount * rate;
            
            return {
                success: true,
                from,
                to,
                amount,
                rate,
                convertedAmount,
                timestamp: new Date().toISOString()
            };
        },
        
        getExchangeRates: async () => {
            await new Promise(resolve => setTimeout(resolve, 200));
            return {
                success: true,
                rates: exchangeRates,
                timestamp: new Date().toISOString()
            };
        },
        
        submitContact: async (data) => {
            await new Promise(resolve => setTimeout(resolve, 400));
            const submission = {
                ...data,
                id: Date.now(),
                createdAt: new Date().toISOString()
            };
            contactSubmissions.push(submission);
            return {
                success: true,
                message: 'Thank you for your inquiry! We will contact you soon.',
                submissionId: submission.id
            };
        },
        
        submitBooking: async (data) => {
            await new Promise(resolve => setTimeout(resolve, 500));
            const booking = {
                ...data,
                id: Date.now(),
                status: 'pending',
                createdAt: new Date().toISOString()
            };
            bookings.push(booking);
            return {
                success: true,
                message: 'Booking submitted successfully! We will confirm shortly.',
                bookingId: booking.id
            };
        },
        
        // Expose data for admin panel
        getContactSubmissions: () => contactSubmissions,
        getBookings: () => bookings,

        // Admin authentication
        authenticate: (username, password) => {
            return username === adminCredentials.username && password === adminCredentials.password;
        },

        // Update credentials
        updateCredentials: (currentPassword, newUsername, newPassword) => {
            if (currentPassword !== adminCredentials.password) {
                return { success: false, message: 'Current password is incorrect.' };
            }
            if (newUsername) {
                adminCredentials.username = newUsername;
            }
            if (newPassword) {
                adminCredentials.password = newPassword;
            }
            // Save to localStorage
            localStorage.setItem('adminCredentials', JSON.stringify(adminCredentials));
            return { success: true, message: 'Credentials updated successfully.' };
        }
    };
})();

// Admin Login Modal and Dashboard separation
const modal = document.getElementById('login-modal');
const loginLink = document.getElementById('admin-login-link');
const closeModal = document.getElementById('close-modal');
const loginForm = document.getElementById('login-form');
const publicSections = document.getElementById('public-sections');
const adminPanel = document.getElementById('admin-panel');
const logoutBtn = document.getElementById('logout-btn');
const changeCredForm = document.getElementById('change-credentials-form');
const credMessage = document.getElementById('credential-message');

// Function to switch to admin mode
function enterAdminMode() {
    publicSections.classList.add('hidden');
    adminPanel.classList.remove('hidden');
    // Change Admin link to Logout
    if (loginLink) {
        loginLink.textContent = 'Logout';
        loginLink.classList.remove('admin-login-btn');
        loginLink.classList.add('admin-logout-btn');
        loginLink.removeEventListener('click', openLoginModal);
        loginLink.addEventListener('click', logout);
    }
    loadAdminData();
}

// Function to switch back to public mode
function exitAdminMode() {
    publicSections.classList.remove('hidden');
    adminPanel.classList.add('hidden');
    // Change Logout back to Admin
    if (loginLink) {
        loginLink.textContent = 'Admin';
        loginLink.classList.remove('admin-logout-btn');
        loginLink.classList.add('admin-login-btn');
        loginLink.removeEventListener('click', logout);
        loginLink.addEventListener('click', openLoginModal);
    }
    sessionStorage.removeItem('adminLoggedIn');
}

function openLoginModal(e) {
    e.preventDefault();
    modal.classList.add('active');
}

function logout(e) {
    e.preventDefault();
    exitAdminMode();
}

loginLink.addEventListener('click', openLoginModal);

closeModal.addEventListener('click', () => {
    modal.classList.remove('active');
});

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('active');
    }
});

loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    if (window.backendAPI.authenticate(username, password)) {
        modal.classList.remove('active');
        sessionStorage.setItem('adminLoggedIn', 'true');
        enterAdminMode();
    } else {
        alert('Invalid credentials. Please try again.');
    }
});

logoutBtn.addEventListener('click', () => {
    exitAdminMode();
});

// Change credentials
if (changeCredForm) {
    changeCredForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const current = document.getElementById('current-password').value;
        const newUsername = document.getElementById('new-username').value.trim();
        const newPass = document.getElementById('new-password').value;
        const confirm = document.getElementById('confirm-password').value;
        
        if (newPass !== confirm) {
            credMessage.textContent = 'New passwords do not match.';
            credMessage.style.color = 'red';
            return;
        }
        
        const result = window.backendAPI.updateCredentials(current, newUsername || null, newPass || null);
        if (result.success) {
            credMessage.textContent = result.message;
            credMessage.style.color = 'var(--primary)';
            // Clear form
            document.getElementById('current-password').value = '';
            document.getElementById('new-username').value = '';
            document.getElementById('new-password').value = '';
            document.getElementById('confirm-password').value = '';
        } else {
            credMessage.textContent = result.message;
            credMessage.style.color = 'red';
        }
    });
}

// Check login status on page load
if (sessionStorage.getItem('adminLoggedIn') === 'true') {
    enterAdminMode();
}

function loadAdminData() {
    const contactBody = document.getElementById('contact-submissions-body');
    const bookingsBody = document.getElementById('bookings-body');
    
    const submissions = window.backendAPI.getContactSubmissions();
    const bookings = window.backendAPI.getBookings();
    
    contactBody.innerHTML = '';
    submissions.forEach(sub => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${sub.name || ''}</td>
            <td>${sub.email || ''}</td>
            <td>${sub.destination || ''}</td>
            <td>${sub.travelDate || ''}</td>
            <td>${sub.message || ''}</td>
        `;
        contactBody.appendChild(row);
    });
    
    bookingsBody.innerHTML = '';
    bookings.forEach(book => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${book.id}</td>
            <td>${book.name || ''}</td>
            <td>${book.email || ''}</td>
            <td>${book.destination || ''}</td>
            <td>${book.startDate || ''} to ${book.endDate || ''}</td>
            <td>${book.status}</td>
        `;
        bookingsBody.appendChild(row);
    });
}

// Currency Converter Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Currency flags mapping (added JMD flag)
    const CURRENCY_FLAGS = {
        'USD': '🇺🇸',
        'EUR': '🇪🇺',
        'GBP': '🇬🇧',
        'JPY': '🇯🇵',
        'CAD': '🇨🇦',
        'AUD': '🇦🇺',
        'CHF': '🇨🇭',
        'CNY': '🇨🇳',
        'INR': '🇮🇳',
        'MXN': '🇲🇽',
        'JMD': '🇯🇲'
    };
    
    // Popular currency pairs for quick conversions (include JMD)
    const POPULAR_PAIRS = [
        { from: 'USD', to: 'EUR', amount: 100 },
        { from: 'EUR', to: 'USD', amount: 100 },
        { from: 'GBP', to: 'USD', amount: 100 },
        { from: 'USD', to: 'JPY', amount: 100 },
        { from: 'USD', to: 'CAD', amount: 100 },
        { from: 'USD', to: 'JMD', amount: 100 }
    ];
    
    // Cache for exchange rates
    let exchangeRatesCache = null;
    let lastFetchTime = null;
    
    // Initialize currency converter
    initCurrencyConverter();
    
    function initCurrencyConverter() {
        setupFooterConverter();
        setupFullConverter();
        fetchExchangeRates();
        loadPopularConversions();
    }
    
    function setupFooterConverter() {
        const amountInput = document.getElementById('amount');
        const fromCurrency = document.getElementById('from-currency');
        const toCurrency = document.getElementById('to-currency');
        const swapBtn = document.getElementById('swap-currencies');
        const convertBtn = document.getElementById('convert-btn');
        const resultDiv = document.getElementById('conversion-result');
        const lastUpdated = document.getElementById('last-updated');
        
        if (!convertBtn) return;
        
        convertBtn.addEventListener('click', function() {
            convertFooterCurrency();
        });
        
        swapBtn.addEventListener('click', function() {
            const temp = fromCurrency.value;
            fromCurrency.value = toCurrency.value;
            toCurrency.value = temp;
            convertFooterCurrency();
        });
        
        amountInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') convertFooterCurrency();
        });
        
        fromCurrency.addEventListener('change', convertFooterCurrency);
        toCurrency.addEventListener('change', convertFooterCurrency);
        
        async function convertFooterCurrency() {
            const amount = parseFloat(amountInput.value);
            if (isNaN(amount) || amount <= 0) {
                resultDiv.textContent = 'Please enter a valid amount';
                return;
            }
            
            try {
                const result = await window.backendAPI.convertCurrency(
                    fromCurrency.value,
                    toCurrency.value,
                    amount
                );
                
                resultDiv.innerHTML = `
                    <div>${amount} ${result.from} = ${result.convertedAmount.toFixed(2)} ${result.to}</div>
                    <div style="font-size: 0.9em; opacity: 0.8;">(1 ${result.from} = ${result.rate.toFixed(4)} ${result.to})</div>
                `;
                
                if (lastFetchTime) {
                    lastUpdated.textContent = `Rates updated ${getTimeAgo(lastFetchTime)}`;
                }
            } catch (error) {
                resultDiv.textContent = 'Error converting currency';
            }
        }
    }
    
    function setupFullConverter() {
        const amountInput = document.getElementById('converter-amount');
        const fromCurrency = document.getElementById('converter-from');
        const toCurrency = document.getElementById('converter-to');
        const swapBtn = document.getElementById('swap-btn');
        const convertBtn = document.getElementById('converter-btn');
        
        function updateFlags() {
            document.getElementById('from-flag').textContent = CURRENCY_FLAGS[fromCurrency.value] || '🏳️';
            document.getElementById('to-flag').textContent = CURRENCY_FLAGS[toCurrency.value] || '🏳️';
        }
        
        updateFlags();
        
        fromCurrency.addEventListener('change', updateFlags);
        toCurrency.addEventListener('change', updateFlags);
        
        convertBtn.addEventListener('click', function() {
            const amount = parseFloat(amountInput.value);
            if (!isNaN(amount) && amount > 0) {
                convertCurrencyFull(amount, fromCurrency.value, toCurrency.value);
            } else {
                alert('Please enter a valid amount');
            }
        });
        
        swapBtn.addEventListener('click', function() {
            const temp = fromCurrency.value;
            fromCurrency.value = toCurrency.value;
            toCurrency.value = temp;
            updateFlags();
            
            const amount = parseFloat(amountInput.value);
            if (!isNaN(amount) && amount > 0) {
                convertCurrencyFull(amount, fromCurrency.value, toCurrency.value);
            }
        });
        
        amountInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                const amount = parseFloat(amountInput.value);
                if (!isNaN(amount) && amount > 0) {
                    convertCurrencyFull(amount, fromCurrency.value, toCurrency.value);
                }
            }
        });
        
        let debounceTimer;
        amountInput.addEventListener('input', function() {
            clearTimeout(debounceTimer);
            debounceTimer = setTimeout(() => {
                const amount = parseFloat(amountInput.value);
                if (!isNaN(amount) && amount > 0) {
                    convertCurrencyFull(amount, fromCurrency.value, toCurrency.value);
                }
            }, 500);
        });
        
        fromCurrency.addEventListener('change', function() {
            const amount = parseFloat(amountInput.value);
            if (!isNaN(amount) && amount > 0) {
                convertCurrencyFull(amount, fromCurrency.value, toCurrency.value);
            }
        });
        
        toCurrency.addEventListener('change', function() {
            const amount = parseFloat(amountInput.value);
            if (!isNaN(amount) && amount > 0) {
                convertCurrencyFull(amount, fromCurrency.value, toCurrency.value);
            }
        });
    }
    
    // Full converter function
    async function convertCurrencyFull(amount, from, to) {
        if (!exchangeRatesCache) {
            alert('Exchange rates not loaded yet. Please wait...');
            return;
        }
        
        const originalAmountSpan = document.getElementById('original-amount');
        const convertedAmountSpan = document.getElementById('converted-amount');
        const exchangeRateSpan = document.getElementById('exchange-rate');
        const converterUpdateTime = document.getElementById('converter-update-time');
        const rateUpdateTime = document.getElementById('rate-update-time');
        
        try {
            const result = await window.backendAPI.convertCurrency(from, to, amount);
            
            function formatCurrency(value, currency) {
                return new Intl.NumberFormat('en-US', {
                    style: 'currency',
                    currency: currency,
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                }).format(value);
            }
            
            originalAmountSpan.textContent = formatCurrency(amount, from);
            convertedAmountSpan.textContent = formatCurrency(result.convertedAmount, to);
            exchangeRateSpan.textContent = `1 ${from} = ${result.rate.toFixed(4)} ${to}`;
            
            const timestamp = new Date(result.timestamp);
            const timeStr = timestamp.toLocaleString();
            converterUpdateTime.textContent = timeStr;
            if (rateUpdateTime) rateUpdateTime.textContent = timeStr;
            
        } catch (error) {
            alert('Conversion failed: ' + error.message);
        }
    }
    
    async function fetchExchangeRates() {
        try {
            const result = await window.backendAPI.getExchangeRates();
            exchangeRatesCache = result.rates;
            lastFetchTime = new Date(result.timestamp);
            
            updateExchangeRatesTable();
            updateLastUpdatedTime();
            
            // Trigger initial conversion
            const amount = parseFloat(document.getElementById('converter-amount').value);
            const from = document.getElementById('converter-from').value;
            const to = document.getElementById('converter-to').value;
            if (!isNaN(amount) && amount > 0) {
                convertCurrencyFull(amount, from, to);
            }
        } catch (error) {
            console.error('Failed to fetch exchange rates:', error);
            useDemoRates();
        }
    }
    
    function useDemoRates() {
        const demoRates = {
            USD: 1,
            EUR: 0.92,
            GBP: 0.79,
            JPY: 150.25,
            CAD: 1.35,
            AUD: 1.52,
            CHF: 0.88,
            CNY: 7.18,
            INR: 83.12,
            MXN: 17.05,
            JMD: 155.00
        };
        
        exchangeRatesCache = demoRates;
        lastFetchTime = new Date();
        
        updateExchangeRatesTable();
        updateLastUpdatedTime();
        
        const amount = parseFloat(document.getElementById('converter-amount').value);
        const from = document.getElementById('converter-from').value;
        const to = document.getElementById('converter-to').value;
        if (!isNaN(amount) && amount > 0) {
            convertCurrencyFull(amount, from, to);
        }
    }
    
    function getExchangeRate(from, to) {
        if (!exchangeRatesCache) return null;
        
        if (from === 'USD') {
            return exchangeRatesCache[to] || null;
        }
        if (to === 'USD') {
            return 1 / (exchangeRatesCache[from] || 1);
        }
        
        const fromRate = exchangeRatesCache[from];
        const toRate = exchangeRatesCache[to];
        
        if (!fromRate || !toRate) return null;
        
        return toRate / fromRate;
    }
    
    function updateExchangeRatesTable() {
        const tableBody = document.getElementById('rates-table-body');
        if (!tableBody || !exchangeRatesCache) return;
        
        tableBody.innerHTML = '';
        
        const currencies = Object.keys(exchangeRatesCache).sort();
        
        currencies.forEach(currency => {
            if (currency === 'USD') return;
            
            const rate = exchangeRatesCache[currency];
            const prevRate = rate * (0.95 + Math.random() * 0.1);
            const change = ((rate - prevRate) / prevRate) * 100;
            
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>
                    <div class="currency-code">${currency}</div>
                    <div class="currency-name">${getCurrencyName(currency)}</div>
                </td>
                <td>${currency}</td>
                <td>${rate.toFixed(4)}</td>
                <td>
                    <span class="rate-change ${change > 0 ? 'positive' : change < 0 ? 'negative' : 'neutral'}">
                        ${change > 0 ? '+' : ''}${change.toFixed(2)}%
                    </span>
                </td>
            `;
            
            tableBody.appendChild(row);
        });
    }
    
    function getCurrencyName(code) {
        const names = {
            'USD': 'US Dollar',
            'EUR': 'Euro',
            'GBP': 'British Pound',
            'JPY': 'Japanese Yen',
            'CAD': 'Canadian Dollar',
            'AUD': 'Australian Dollar',
            'CHF': 'Swiss Franc',
            'CNY': 'Chinese Yuan',
            'INR': 'Indian Rupee',
            'MXN': 'Mexican Peso',
            'JMD': 'Jamaican Dollar'
        };
        return names[code] || 'Unknown Currency';
    }
    
    function loadPopularConversions() {
        const container = document.getElementById('popular-conversions');
        if (!container) return;
        
        container.innerHTML = '';
        
        POPULAR_PAIRS.forEach(pair => {
            const rate = getExchangeRate(pair.from, pair.to);
            if (rate === null) return;
            
            const convertedAmount = pair.amount * rate;
            
            const conversionDiv = document.createElement('div');
            conversionDiv.className = 'popular-conversion';
            conversionDiv.innerHTML = `
                <div class="pop-conversion-amount">${pair.amount} ${pair.from}</div>
                <div class="pop-conversion-rate">${convertedAmount.toFixed(2)} ${pair.to}</div>
            `;
            
            conversionDiv.addEventListener('click', function() {
                const fromSelect = document.getElementById('converter-from');
                const toSelect = document.getElementById('converter-to');
                const amountInput = document.getElementById('converter-amount');
                
                if (fromSelect && toSelect && amountInput) {
                    fromSelect.value = pair.from;
                    toSelect.value = pair.to;
                    amountInput.value = pair.amount;
                    
                    document.getElementById('from-flag').textContent = CURRENCY_FLAGS[pair.from] || '🏳️';
                    document.getElementById('to-flag').textContent = CURRENCY_FLAGS[pair.to] || '🏳️';
                    
                    convertCurrencyFull(pair.amount, pair.from, pair.to);
                }
            });
            
            container.appendChild(conversionDiv);
        });
    }
    
    function updateLastUpdatedTime() {
        if (!lastFetchTime) return;
        
        const timeAgo = getTimeAgo(lastFetchTime);
        const exactTime = lastFetchTime.toLocaleString();
        
        document.querySelectorAll('.last-update, .update-info').forEach(el => {
            if (el.id !== 'converter-update-time' && el.id !== 'rate-update-time') {
                el.textContent = `Rates updated ${timeAgo}`;
            }
        });
        
        const converterUpdate = document.getElementById('converter-update-time');
        const rateUpdate = document.getElementById('rate-update-time');
        if (converterUpdate) converterUpdate.textContent = exactTime;
        if (rateUpdate) rateUpdate.textContent = exactTime;
    }
    
    function getTimeAgo(timestamp) {
        const now = new Date();
        const diff = now - timestamp;
        
        const minutes = Math.floor(diff / 60000);
        const hours = Math.floor(diff / 3600000);
        const days = Math.floor(diff / 86400000);
        
        if (minutes < 1) return 'just now';
        if (minutes < 60) return `${minutes} minute${minutes === 1 ? '' : 's'} ago`;
        if (hours < 24) return `${hours} hour${hours === 1 ? '' : 's'} ago`;
        return `${days} day${days === 1 ? '' : 's'} ago`;
    }
});