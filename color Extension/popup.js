document.addEventListener('DOMContentLoaded', function() {
    const colorPicker = document.getElementById('colorPicker');
    const colorValue = document.getElementById('colorValue');
    const applyBtn = document.getElementById('applyBtn');
    const resetBtn = document.getElementById('resetBtn');
    const status = document.getElementById('status');
    const presetColors = document.querySelectorAll('.preset-color');

    // Update color value display when color picker changes
    colorPicker.addEventListener('input', function() {
        colorValue.textContent = this.value;
        updatePresetSelection(this.value);
    });

    // Handle preset color clicks
    presetColors.forEach(preset => {
        preset.addEventListener('click', function() {
            const color = this.getAttribute('data-color');
            colorPicker.value = color;
            colorValue.textContent = color;
            updatePresetSelection(color);
        });
    });

    // Update preset color selection
    function updatePresetSelection(selectedColor) {
        presetColors.forEach(preset => {
            const presetColor = preset.getAttribute('data-color');
            if (presetColor === selectedColor) {
                preset.classList.add('selected');
            } else {
                preset.classList.remove('selected');
            }
        });
    }

    // Show status message
    function showStatus(message, type = 'info') {
        status.textContent = message;
        status.className = `status-message ${type}`;
        
        // Clear status after 3 seconds
        setTimeout(() => {
            status.textContent = '';
            status.className = 'status-message';
        }, 3000);
    }

    // Apply color to current tab
    applyBtn.addEventListener('click', async function() {
        const selectedColor = colorPicker.value;
        
        try {
            const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
            
            if (tab) {
                // Send message to content script to apply background color
                chrome.tabs.sendMessage(tab.id, {
                    action: 'changeBackground',
                    color: selectedColor
                }, function(response) {
                    if (chrome.runtime.lastError) {
                        showStatus('Error: Could not apply color', 'error');
                    } else if (response && response.success) {
                        showStatus('Background color applied successfully!', 'success');
                    } else {
                        showStatus('Failed to apply background color', 'error');
                    }
                });
            }
        } catch (error) {
            showStatus('Error: Unable to access current tab', 'error');
        }
    });

    // Reset background color
    resetBtn.addEventListener('click', async function() {
        try {
            const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
            
            if (tab) {
                // Send message to content script to reset background color
                chrome.tabs.sendMessage(tab.id, {
                    action: 'resetBackground'
                }, function(response) {
                    if (chrome.runtime.lastError) {
                        showStatus('Error: Could not reset color', 'error');
                    } else if (response && response.success) {
                        showStatus('Background color reset successfully!', 'success');
                        // Reset color picker to default
                        colorPicker.value = '#ffffff';
                        colorValue.textContent = '#ffffff';
                        updatePresetSelection('#ffffff');
                    } else {
                        showStatus('Failed to reset background color', 'error');
                    }
                });
            }
        } catch (error) {
            showStatus('Error: Unable to access current tab', 'error');
        }
    });

    // Initialize with default color selection
    updatePresetSelection(colorPicker.value);
});
