// Store original background color for reset functionality
let originalBackgroundColor = null;
let customBackgroundElement = null;

// Initialize when content script loads
(function() {
    // Store the original body background color
    const body = document.body;
    if (body) {
        const computedStyle = window.getComputedStyle(body);
        originalBackgroundColor = computedStyle.backgroundColor;
        
        // If no background color is set, default to transparent/white
        if (!originalBackgroundColor || originalBackgroundColor === 'rgba(0, 0, 0, 0)' || originalBackgroundColor === 'transparent') {
            originalBackgroundColor = '#ffffff';
        }
    }
})();

// Listen for messages from popup
chrome.runtime.onMessage.addListener(function(request, sender, sendResponse) {
    if (request.action === 'changeBackground') {
        const success = changeBackgroundColor(request.color);
        sendResponse({ success: success });
    } else if (request.action === 'resetBackground') {
        const success = resetBackgroundColor();
        sendResponse({ success: success });
    }
    return true; // Keep the message channel open for async response
});

function changeBackgroundColor(color) {
    try {
        const body = document.body;
        if (!body) {
            console.error('Body element not found');
            return false;
        }

        // Remove any existing custom background element
        if (customBackgroundElement) {
            customBackgroundElement.remove();
            customBackgroundElement = null;
        }

        // Create a custom overlay element for the background
        customBackgroundElement = document.createElement('div');
        customBackgroundElement.style.cssText = `
            position: fixed !important;
            top: 0 !important;
            left: 0 !important;
            width: 100% !important;
            height: 100% !important;
            background-color: ${color} !important;
            z-index: -999999 !important;
            pointer-events: none !important;
            opacity: 1 !important;
        `;

        // Insert the overlay at the beginning of the body
        body.insertBefore(customBackgroundElement, body.firstChild);

        // Also set body background as fallback
        body.style.backgroundColor = color;

        console.log('Background color changed to:', color);
        return true;
    } catch (error) {
        console.error('Error changing background color:', error);
        return false;
    }
}

function resetBackgroundColor() {
    try {
        const body = document.body;
        if (!body) {
            console.error('Body element not found');
            return false;
        }

        // Remove custom background element if it exists
        if (customBackgroundElement) {
            customBackgroundElement.remove();
            customBackgroundElement = null;
        }

        // Restore original background color
        if (originalBackgroundColor) {
            body.style.backgroundColor = originalBackgroundColor;
        } else {
            // If no original color stored, remove background color
            body.style.backgroundColor = '';
        }

        console.log('Background color reset to original');
        return true;
    } catch (error) {
        console.error('Error resetting background color:', error);
        return false;
    }
}

// Handle page navigation to reset background
window.addEventListener('beforeunload', function() {
    // Clean up custom background element when page unloads
    if (customBackgroundElement) {
        customBackgroundElement.remove();
    }
});

// Handle dynamic content changes
const observer = new MutationObserver(function(mutations) {
    mutations.forEach(function(mutation) {
        if (mutation.type === 'childList' && customBackgroundElement) {
            // Ensure our background element stays at the beginning of the body
            const body = document.body;
            if (body && body.firstChild !== customBackgroundElement) {
                body.insertBefore(customBackgroundElement, body.firstChild);
            }
        }
    });
});

// Start observing the body for changes
if (document.body) {
    observer.observe(document.body, {
        childList: true,
        subtree: true
    });
}
