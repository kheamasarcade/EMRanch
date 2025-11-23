// Animal data with icons and tasks
const animals = [
    { name: 'Sheep', icon: '🐑', id: 'sheep' },
    { name: 'Goats', icon: '🐐', id: 'goats' },
    { name: 'Pigs', icon: '🐷', id: 'pigs' },
    { name: 'Horses', icon: '🐴', id: 'horses' },
    { name: 'Cows', icon: '🐄', id: 'cows' },
    { name: 'Bulls', icon: '🐂', id: 'bulls' },
    { name: 'Chickens', icon: '🐔', id: 'chickens' }
];

const tasks = [
    { id: 'fed', label: 'Fed and Watered Daily' },
    { id: 'stats', label: 'Stats Checked (age, illness, etc.)' },
    { id: 'produce', label: 'Produce Taken' },
    { id: 'cuddled', label: 'Cuddled' },
    { id: 'poop', label: 'Poop Picked Up' },
    { id: 'walked', label: 'Walked' }
];

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    // Set current date
    const dateElement = document.getElementById('currentDate');
    const today = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    dateElement.textContent = today.toLocaleDateString('en-US', options);
    
    // Generate animal cards
    generateAnimalCards();
    
    // Load saved data
    loadData();
    
    // Add event listeners
    document.getElementById('workerName').addEventListener('input', saveData);
    document.getElementById('generateReport').addEventListener('click', generateReport);
});

// Generate animal tracking cards
function generateAnimalCards() {
    const grid = document.getElementById('animalsGrid');
    
    animals.forEach(animal => {
        const card = document.createElement('div');
        card.className = 'animal-card';
        
        let tasksHTML = '';
        tasks.forEach(task => {
            const checkboxId = `${animal.id}-${task.id}`;
            tasksHTML += `
                <li class="task-item">
                    <input type="checkbox" 
                           id="${checkboxId}" 
                           class="task-checkbox" 
                           data-animal="${animal.id}" 
                           data-task="${task.id}"
                           onchange="saveData()">
                    <label for="${checkboxId}" class="task-label">${task.label}</label>
                </li>
            `;
        });
        
        card.innerHTML = `
            <div class="animal-header">
                <div class="animal-icon">${animal.icon}</div>
                <h4 class="animal-name">${animal.name}</h4>
            </div>
            <ul class="task-list">
                ${tasksHTML}
            </ul>
        `;
        
        grid.appendChild(card);
    });
}

// Save data to localStorage
function saveData() {
    const data = {
        workerName: document.getElementById('workerName').value,
        tasks: {}
    };
    
    // Save all checkbox states
    document.querySelectorAll('.task-checkbox').forEach(checkbox => {
        const key = `${checkbox.dataset.animal}-${checkbox.dataset.task}`;
        data.tasks[key] = checkbox.checked;
    });
    
    localStorage.setItem('ranchShiftData', JSON.stringify(data));
}

// Load data from localStorage
function loadData() {
    const savedData = localStorage.getItem('ranchShiftData');
    if (savedData) {
        const data = JSON.parse(savedData);
        
        // Load worker name
        if (data.workerName) {
            document.getElementById('workerName').value = data.workerName;
        }
        
        // Load checkbox states
        if (data.tasks) {
            Object.keys(data.tasks).forEach(key => {
                const checkbox = document.querySelector(`[data-animal="${key.split('-')[0]}"][data-task="${key.split('-')[1]}"]`);
                if (checkbox) {
                    checkbox.checked = data.tasks[key];
                }
            });
        }
    }
}

// Generate report and display on page
function generateReport() {
    const workerName = document.getElementById('workerName').value || 'Unknown Ranch Hand';
    
    // Collect data
    const reportData = {
        workerName: workerName,
        date: new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }),
        animals: []
    };
    
    animals.forEach(animal => {
        const animalData = {
            name: animal.name,
            icon: animal.icon,
            tasks: []
        };
        
        tasks.forEach(task => {
            const checkbox = document.querySelector(`[data-animal="${animal.id}"][data-task="${task.id}"]`);
            animalData.tasks.push({
                label: task.label,
                completed: checkbox ? checkbox.checked : false
            });
        });
        
        reportData.animals.push(animalData);
    });
    
    // Create report HTML
    const reportHTML = createReportHTML(reportData);
    
    // Create temporary container for rendering
    const tempContainer = document.createElement('div');
    tempContainer.innerHTML = reportHTML;
    tempContainer.style.position = 'absolute';
    tempContainer.style.left = '-9999px';
    tempContainer.style.top = '0';
    document.body.appendChild(tempContainer);
    
    // Wait a moment for fonts to load, then generate
    setTimeout(() => {
        displayReportImage(tempContainer);
    }, 500);
}

// Create report HTML - Optimized for Discord
function createReportHTML(data) {
    let animalsHTML = '';
    
    data.animals.forEach(animal => {
        let tasksHTML = '';
        animal.tasks.forEach(task => {
            const status = task.completed ? '✓' : '✗';
            const statusClass = task.completed ? 'task-complete' : 'task-incomplete';
            tasksHTML += `<div class="report-task"><span class="${statusClass}">${status}</span> ${task.label}</div>`;
        });
        
        animalsHTML += `
            <div class="report-section">
                <h3 class="report-animal-title">${animal.icon} ${animal.name}</h3>
                <div class="report-tasks">
                    ${tasksHTML}
                </div>
            </div>
        `;
    });
    
    return `
        <div class="report-container">
            <div class="report-header">
                <h1 class="report-title">EMERALD RANCH</h1>
                <h2 class="report-subtitle">Worker Shift Report</h2>
            </div>
            <div class="report-info">
                <p>Ranch Hand: ${data.workerName}</p>
                <p>Date: ${data.date}</p>
            </div>
            <div class="report-animals-grid">
                ${animalsHTML}
            </div>
            <div class="newspaper-footer" style="text-align: center; font-style: italic; color: #6d4c41; margin-top: 15px; padding-top: 15px; border-top: 3px double #5d4037;">
                <p>~ Keepin' the ranch runnin' smooth since 1899 ~</p>
            </div>
        </div>
    `;
}

// Display report as image on the page
async function displayReportImage(container) {
    console.log('Starting report generation...');
    
    try {
        // Check if html2canvas is loaded
        if (typeof html2canvas === 'undefined') {
            alert('Error: Report generation library not loaded. Please refresh the page and try again.');
            document.body.removeChild(container);
            return;
        }
        
        console.log('Generating canvas from HTML...');
        const canvas = await html2canvas(container, {
            scale: 2,
            backgroundColor: '#f4e8d0',
            logging: false,
            useCORS: true,
            allowTaint: true,
            width: 750,
            height: container.offsetHeight
        });
        
        console.log('Canvas created successfully');
        
        // Remove temp container
        document.body.removeChild(container);
        
        // Convert to image
        const imgData = canvas.toDataURL('image/png');
        console.log('Image data created, size:', Math.round(imgData.length / 1024), 'KB');
        
        // Create modal overlay
        const modal = document.createElement('div');
        modal.className = 'report-modal';
        modal.innerHTML = `
            <div class="report-modal-content">
                <div class="report-modal-header">
                    <h2>📋 Your Shift Report</h2>
                    <button class="close-modal" onclick="closeReportModal()">✕</button>
                </div>
                <div class="report-modal-body">
                    <p class="report-instructions">Right-click the image below and select "Save Image As..." to save for Discord!</p>
                    <img src="${imgData}" alt="Shift Report" class="report-image" id="reportImage">
                </div>
                <div class="report-modal-footer">
                    <button class="download-btn" onclick="downloadReportImage()">💾 Download Image</button>
                    <button class="close-btn" onclick="closeReportModal()">Close</button>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Store current image data for download
        window.currentReportImage = imgData;
        console.log('Report modal displayed successfully');
        
    } catch (error) {
        console.error('Error generating report:', error);
        alert('Error generating report: ' + error.message + '\n\nPlease check the browser console (F12) for more details.');
        if (document.body.contains(container)) {
            document.body.removeChild(container);
        }
    }
}

// Close report modal
function closeReportModal() {
    const modal = document.querySelector('.report-modal');
    if (modal) {
        modal.remove();
    }
    window.currentReportImage = null;
}

// Download report image
function downloadReportImage() {
    try {
        if (!window.currentReportImage) {
            alert('No report image available. Please generate a report first.');
            return;
        }
        
        console.log('Initiating download...');
        const link = document.createElement('a');
        link.href = window.currentReportImage;
        link.download = `Emerald_Ranch_Shift_Report_${new Date().toISOString().split('T')[0]}.png`;
        
        // Trigger download
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        console.log('Download triggered successfully');
        alert('Download started! Check your downloads folder.');
        
    } catch (error) {
        console.error('Error downloading image:', error);
        alert('Error downloading image: ' + error.message);
    }
}