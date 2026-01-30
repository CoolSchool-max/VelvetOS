// VelvetOS - Window Manager

class WindowManager {
    constructor() {
        this.windows = [];
        this.zIndexCounter = 100;
        this.activeWindow = null;
    }

    createWindow(appId, appData) {
        // Check if window already exists
        const existingWindow = this.windows.find(w => w.appId === appId);
        if (existingWindow) {
            this.focusWindow(existingWindow.id);
            return;
        }

        const windowId = 'window-' + Date.now();
        const windowEl = document.createElement('div');
        windowEl.className = 'window';
        windowEl.id = windowId;
        windowEl.style.zIndex = ++this.zIndexCounter;

        // Default window size and position
        const width = 900;
        const height = 600;
        const left = (window.innerWidth - width) / 2 + (this.windows.length * 30);
        const top = (window.innerHeight - height - 50) / 2 + (this.windows.length * 30);

        windowEl.style.width = width + 'px';
        windowEl.style.height = height + 'px';
        windowEl.style.left = left + 'px';
        windowEl.style.top = top + 'px';

        windowEl.innerHTML = `
            <div class="window-titlebar">
                <div class="window-title">
                    <span class="icon">${appData.icon}</span>
                    <span>${appData.name}</span>
                </div>
                <div class="window-controls">
                    <button class="window-control minimize">−</button>
                    <button class="window-control maximize">□</button>
                    <button class="window-control close">×</button>
                </div>
            </div>
            <div class="window-content"></div>
        `;

        document.getElementById('windowsContainer').appendChild(windowEl);

        // Render app content
        const windowContent = windowEl.querySelector('.window-content');
        if (appData.render) {
            appData.render(windowContent);
        }

        // Add to windows array
        const windowObj = {
            id: windowId,
            appId: appId,
            element: windowEl,
            isMaximized: false
        };
        this.windows.push(windowObj);

        // Setup window controls
        this.setupWindowControls(windowObj);
        this.makeDraggable(windowObj);

        // Show window
        setTimeout(() => {
            windowEl.classList.add('active');
            this.focusWindow(windowId);
        }, 10);

        // Add to taskbar
        this.addToTaskbar(appId, appData);
    }

    setupWindowControls(windowObj) {
        const { element, id } = windowObj;
        const minimizeBtn = element.querySelector('.minimize');
        const maximizeBtn = element.querySelector('.maximize');
        const closeBtn = element.querySelector('.close');

        minimizeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.minimizeWindow(id);
        });

        maximizeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.toggleMaximize(id);
        });

        closeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.closeWindow(id);
        });

        // Focus on click
        element.addEventListener('mousedown', () => {
            this.focusWindow(id);
        });
    }

    makeDraggable(windowObj) {
        const { element } = windowObj;
        const titlebar = element.querySelector('.window-titlebar');
        let isDragging = false;
        let currentX, currentY, initialX, initialY;

        titlebar.addEventListener('mousedown', (e) => {
            if (e.target.closest('.window-controls')) return;
            if (windowObj.isMaximized) return;

            isDragging = true;
            initialX = e.clientX - element.offsetLeft;
            initialY = e.clientY - element.offsetTop;

            titlebar.style.cursor = 'grabbing';
        });

        document.addEventListener('mousemove', (e) => {
            if (!isDragging) return;

            e.preventDefault();
            currentX = e.clientX - initialX;
            currentY = e.clientY - initialY;

            // Keep window within bounds
            const maxX = window.innerWidth - element.offsetWidth;
            const maxY = window.innerHeight - element.offsetHeight - 50;

            currentX = Math.max(0, Math.min(currentX, maxX));
            currentY = Math.max(0, Math.min(currentY, maxY));

            element.style.left = currentX + 'px';
            element.style.top = currentY + 'px';
        });

        document.addEventListener('mouseup', () => {
            if (isDragging) {
                isDragging = false;
                titlebar.style.cursor = 'move';
            }
        });
    }

    focusWindow(windowId) {
        this.windows.forEach(w => {
            if (w.id === windowId) {
                w.element.style.zIndex = ++this.zIndexCounter;
                this.activeWindow = w;
            }
        });
    }

    minimizeWindow(windowId) {
        const window = this.windows.find(w => w.id === windowId);
        if (window) {
            window.element.classList.add('minimizing');
            setTimeout(() => {
                window.element.classList.remove('active', 'minimizing');
            }, 300);
        }
    }

    toggleMaximize(windowId) {
        const window = this.windows.find(w => w.id === windowId);
        if (window) {
            window.isMaximized = !window.isMaximized;
            window.element.classList.toggle('maximized');
        }
    }

    closeWindow(windowId) {
        const windowIndex = this.windows.findIndex(w => w.id === windowId);
        if (windowIndex !== -1) {
            const window = this.windows[windowIndex];
            window.element.classList.add('minimizing');
            
            setTimeout(() => {
                window.element.remove();
                this.windows.splice(windowIndex, 1);
                
                // Remove from taskbar
                this.removeFromTaskbar(window.appId);
            }, 300);
        }
    }

    addToTaskbar(appId, appData) {
        const taskbarApps = document.getElementById('taskbarApps');
        
        // Check if already in taskbar
        if (document.getElementById('taskbar-' + appId)) return;

        const taskbarBtn = document.createElement('button');
        taskbarBtn.className = 'taskbar-app active';
        taskbarBtn.id = 'taskbar-' + appId;
        taskbarBtn.innerHTML = appData.icon;
        taskbarBtn.title = appData.name;

        taskbarBtn.addEventListener('click', () => {
            const window = this.windows.find(w => w.appId === appId);
            if (window) {
                if (window.element.classList.contains('active')) {
                    this.minimizeWindow(window.id);
                } else {
                    window.element.classList.add('active');
                    this.focusWindow(window.id);
                }
            }
        });

        taskbarApps.appendChild(taskbarBtn);
    }

    removeFromTaskbar(appId) {
        const taskbarBtn = document.getElementById('taskbar-' + appId);
        if (taskbarBtn) {
            taskbarBtn.remove();
        }
    }

    getOpenWindow(appId) {
        return this.windows.find(w => w.appId === appId);
    }
}

// Create global window manager instance
const windowManager = new WindowManager();
