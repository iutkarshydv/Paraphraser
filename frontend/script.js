document.addEventListener('DOMContentLoaded', () => {
    // Get DOM elements
    const originalTextArea = document.getElementById('original-text');
    const paraphraseBtn = document.getElementById('paraphrase-btn');
    const paraphrasedTextDiv = document.getElementById('paraphrased-text');
    const copyBtn = document.getElementById('copy-btn');
    const loadingDiv = document.getElementById('loading');
    const errorMessageDiv = document.getElementById('error-message');
    const inputSection = document.querySelector('.input-section');
    const outputSection = document.querySelector('.output-section');
    
    // Backend API URL
    const API_URL = 'http://localhost:5000/paraphrase';
    
    // Immediately hide the loading spinner when the page loads
    document.body.onload = function() {
        loadingDiv.style.display = 'none';
        loadingDiv.classList.add('hidden');
        
        // Add entrance animations
        setTimeout(() => {
            inputSection.style.animation = 'fadeIn 0.8s ease-in-out';
            setTimeout(() => {
                outputSection.style.animation = 'fadeIn 0.8s ease-in-out';
            }, 200);
        }, 300);
    };
    
    // Force hide loading spinner initially
    loadingDiv.style.display = 'none';
    loadingDiv.classList.add('hidden');
    
    // Add focus effect to textarea
    originalTextArea.addEventListener('focus', () => {
        inputSection.classList.add('focused');
    });
    
    originalTextArea.addEventListener('blur', () => {
        inputSection.classList.remove('focused');
    });
    
    // Function to paraphrase text
    async function paraphraseText() {
        const text = originalTextArea.value.trim();
        
        if (!text) {
            // Create a more elegant notification instead of alert
            showNotification('Please enter some text to paraphrase', 'warning');
            originalTextArea.focus();
            return;
        }
        
        // Show loading spinner
        loadingDiv.style.display = 'flex';
        loadingDiv.classList.remove('hidden');
        errorMessageDiv.classList.add('hidden');
        paraphraseBtn.disabled = true;
        copyBtn.disabled = true;
        paraphrasedTextDiv.textContent = 'Paraphrasing...';
        
        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ text })
            });
            
            if (!response.ok) {
                throw new Error('Server responded with an error');
            }
            
            const data = await response.json();
            paraphrasedTextDiv.textContent = data.paraphrased;
            copyBtn.disabled = false;
            
        } catch (error) {
            console.error('Error:', error);
            errorMessageDiv.classList.remove('hidden');
            paraphrasedTextDiv.textContent = 'Your paraphrased text will appear here...';
        } finally {
            // Hide loading spinner
            loadingDiv.style.display = 'none';
            loadingDiv.classList.add('hidden');
            paraphraseBtn.disabled = false;
        }
    }
    
    // Function to copy text to clipboard
    function copyToClipboard() {
        const textToCopy = paraphrasedTextDiv.textContent;
        navigator.clipboard.writeText(textToCopy)
            .then(() => {
                const originalText = copyBtn.innerHTML;
                copyBtn.innerHTML = '<i class="fas fa-check"></i> Copied!';
                copyBtn.classList.add('success');
                
                // Add a subtle highlight effect to the output box
                paraphrasedTextDiv.classList.add('highlight');
                setTimeout(() => {
                    paraphrasedTextDiv.classList.remove('highlight');
                }, 300);
                
                setTimeout(() => {
                    copyBtn.innerHTML = originalText;
                    copyBtn.classList.remove('success');
                }, 2000);
                
                showNotification('Text copied to clipboard!', 'success');
            })
            .catch(err => {
                console.error('Failed to copy text: ', err);
                showNotification('Failed to copy text', 'error');
            });
    }
    
    // Function to show notifications
    function showNotification(message, type = 'info') {
        // Remove any existing notifications
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }
        
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        
        // Set icon based on type
        let icon = 'info-circle';
        if (type === 'success') icon = 'check-circle';
        if (type === 'warning') icon = 'exclamation-triangle';
        if (type === 'error') icon = 'times-circle';
        
        notification.innerHTML = `<i class="fas fa-${icon}"></i> ${message}`;
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.classList.add('show');
        }, 10);
        
        // Remove after delay
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
    }
    
    // Event listeners
    paraphraseBtn.addEventListener('click', paraphraseText);
    copyBtn.addEventListener('click', copyToClipboard);
    
    // Check if backend is available
    fetch('http://localhost:5000/health')
        .then(response => {
            if (!response.ok) {
                throw new Error('Backend server is not available');
            }
            return response.json();
        })
        .then(data => {
            console.log('Backend status:', data.status);
            // Ensure loading is hidden when backend is available
            loadingDiv.style.display = 'none';
            loadingDiv.classList.add('hidden');
            showNotification('Connected to paraphrasing service', 'success');
        })
        .catch(error => {
            console.error('Backend connection error:', error);
            errorMessageDiv.innerHTML = '<i class="fas fa-exclamation-circle"></i> Backend server is not running. Please start the server before using the application.';
            errorMessageDiv.classList.remove('hidden');
            // Ensure loading is hidden when there's an error
            loadingDiv.style.display = 'none';
            loadingDiv.classList.add('hidden');
            paraphraseBtn.disabled = true;
            showNotification('Failed to connect to the backend server', 'error');
        });
        
    // Add character counter
    originalTextArea.addEventListener('input', function() {
        const charCount = this.value.length;
        const wordCount = this.value.trim().split(/\s+/).filter(Boolean).length;
        
        // Update or create the counter element
        let counter = document.querySelector('.char-counter');
        if (!counter) {
            counter = document.createElement('div');
            counter.className = 'char-counter';
            inputSection.appendChild(counter);
        }
        
        counter.textContent = `${charCount} characters, ${wordCount} words`;
        
        // Visual feedback for long text
        if (charCount > 500) {
            counter.classList.add('warning');
        } else {
            counter.classList.remove('warning');
        }
    });
});
