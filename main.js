// VelvetOS - Main Application Logic

document.addEventListener('DOMContentLoaded', () => {
    initializeDesktop();
    initializeStartMenu();
    initializeTaskbar();
    initializeSystemTray();
});

function initializeDesktop() {
    const desktopIcons = document.getElementById('desktopIcons');
    
    // Desktop shortcuts
    const desktopApps = ['browser', 'files', 'notes', 'calculator'];
    
    desktopApps.forEach(appId => {
        const appData = apps[appId];
        const icon = createDesktopIcon(appId, appData);
        desktopIcons.appendChild(icon);
    });
}

function createDesktopIcon(appId, appData) {
    const icon = document.createElement('div');
    icon.className = 'desktop-icon';
    icon.innerHTML = `
        <span class="icon">${appData.icon}</span>
        <span>${appData.name}</span>
    `;
    
    icon.addEventListener('dblclick', () => {
        windowManager.createWindow(appId, appData);
    });
    
    return icon;
}

function initializeStartMenu() {
    const startButton = document.getElementById('startButton');
    const startMenu = document.getElementById('startMenu');
    const pinnedApps = document.getElementById('pinnedApps');
    const searchInput = document.getElementById('startSearchInput');
    const powerButton = document.getElementById('powerButton');
    
    // Toggle start menu
    startButton.addEventListener('click', (e) => {
        e.stopPropagation();
        startMenu.classList.toggle('active');
        startButton.classList.toggle('active');
    });
    
    // Close start menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!startMenu.contains(e.target) && !startButton.contains(e.target)) {
            startMenu.classList.remove('active');
            startButton.classList.remove('active');
        }
    });
    
    // Populate pinned apps
    Object.keys(apps).forEach(appId => {
        const appData = apps[appId];
        if (appData.pinned) {
            const appItem = createAppItem(appId, appData);
            pinnedApps.appendChild(appItem);
        }
    });
    
    // Search functionality
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const appItems = pinnedApps.querySelectorAll('.app-item');
        
        appItems.forEach(item => {
            const appName = item.querySelector('span').textContent.toLowerCase();
            item.style.display = appName.includes(query) ? 'flex' : 'none';
        });
    });
    
    // Power button
    powerButton.addEventListener('click', () => {
        if (confirm('Are you sure you want to shut down VelvetOS?')) {
            document.body.style.opacity = '0';
            setTimeout(() => {
                document.body.innerHTML = `
                    <div style="display: flex; align-items: center; justify-content: center; height: 100vh; flex-direction: column; gap: 20px;">
                        <div style="font-size: 48px;">⏻</div>
                        <div style="font-size: 24px;">Shutting down...</div>
                    </div>
                `;
                setTimeout(() => {
                    location.reload();
                }, 2000);
            }, 500);
        }
    });
}

function createAppItem(appId, appData) {
    const item = document.createElement('div');
    item.className = 'app-item';
    item.innerHTML = `
        <span class="icon">${appData.icon}</span>
        <span>${appData.name}</span>
    `;
    
    item.addEventListener('click', () => {
        windowManager.createWindow(appId, appData);
        document.getElementById('startMenu').classList.remove('active');
        document.getElementById('startButton').classList.remove('active');
    });
    
    return item;
}

function initializeTaskbar() {
    // Taskbar is managed by WindowManager
    // This function can be used for additional taskbar features
}

function initializeSystemTray() {
    const currentTime = document.getElementById('currentTime');
    const currentDate = document.getElementById('currentDate');
    
    function updateTime() {
        const now = new Date();
        
        // Update time
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        currentTime.textContent = `${hours}:${minutes}`;
        
        // Update date
        const options = { month: 'short', day: 'numeric' };
        currentDate.textContent = now.toLocaleDateString('en-US', options);
    }
    
    updateTime();
    setInterval(updateTime, 1000);
    
    // System tray icon interactions
    const wifiIcon = document.getElementById('wifiIcon');
    const volumeIcon = document.getElementById('volumeIcon');
    const batteryIcon = document.getElementById('batteryIcon');
    
    wifiIcon.addEventListener('click', () => {
        alert('Wi-Fi: Connected\nNetwork: VelvetOS Network\nSignal Strength: Excellent');
    });
    
    volumeIcon.addEventListener('click', () => {
        alert('Volume: 80%\nOutput Device: Speakers');
    });
    
    batteryIcon.addEventListener('click', () => {
        alert('Battery: 85%\nStatus: Charging\nTime Remaining: 2 hours');
    });
}

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Windows key (Meta) or Ctrl+Esc for Start Menu
    if (e.key === 'Meta' || (e.ctrlKey && e.key === 'Escape')) {
        e.preventDefault();
        document.getElementById('startButton').click();
    }
    
    // Alt+F4 to close active window
    if (e.altKey && e.key === 'F4') {
        e.preventDefault();
        if (windowManager.activeWindow) {
            windowManager.closeWindow(windowManager.activeWindow.id);
        }
    }
    
    // Windows+E for File Explorer
    if (e.metaKey && e.key === 'e') {
        e.preventDefault();
        windowManager.createWindow('files', apps.files);
    }
    
    // Windows+R for Terminal
    if (e.metaKey && e.key === 'r') {
        e.preventDefault();
        windowManager.createWindow('terminal', apps.terminal);
    }
});

// Prevent context menu on desktop
document.getElementById('desktop').addEventListener('contextmenu', (e) => {
    e.preventDefault();
});

// Welcome message
setTimeout(() => {
    console.log('%c Welcome to VelvetOS ', 'background: #00e5ff; color: #0d0d12; font-size: 20px; font-weight: bold; padding: 10px;');
    console.log('%c A modern, minimalistic web-based operating system ', 'color: #00e5ff; font-size: 14px;');
    console.log('%c Keyboard Shortcuts: ', 'color: #e8e8f2; font-size: 12px; font-weight: bold; margin-top: 10px;');
    console.log('%c • Windows Key or Ctrl+Esc: Open Start Menu', 'color: #9999b3; font-size: 11px;');
    console.log('%c • Alt+F4: Close Active Window', 'color: #9999b3; font-size: 11px;');
    console.log('%c • Windows+E: File Explorer', 'color: #9999b3; font-size: 11px;');
    console.log('%c • Windows+R: Terminal', 'color: #9999b3; font-size: 11px;');
}, 1000);
