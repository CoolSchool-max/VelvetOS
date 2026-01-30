// VelvetOS - Apps Configuration

const apps = {
    browser: {
        name: 'Browser',
        icon: '🌐',
        pinned: true,
        category: 'productivity',
        render: (windowContent) => {
            windowContent.innerHTML = `
                <div style="display: flex; flex-direction: column; height: 100%;">
                    <div class="browser-toolbar">
                        <div class="browser-nav">
                            <button id="backBtn" disabled>←</button>
                            <button id="forwardBtn" disabled>→</button>
                            <button id="refreshBtn">↻</button>
                            <button id="homeBtn">🏠</button>
                        </div>
                        <div class="browser-address-bar">
                            <span class="lock-icon">🔒</span>
                            <input type="text" id="addressBar" placeholder="Search or enter web address" value="https://www.google.com">
                        </div>
                    </div>
                    <iframe class="browser-frame" id="browserFrame" src="https://www.google.com" sandbox="allow-same-origin allow-scripts allow-popups allow-forms"></iframe>
                </div>
            `;

            const addressBar = windowContent.querySelector('#addressBar');
            const browserFrame = windowContent.querySelector('#browserFrame');
            const backBtn = windowContent.querySelector('#backBtn');
            const forwardBtn = windowContent.querySelector('#forwardBtn');
            const refreshBtn = windowContent.querySelector('#refreshBtn');
            const homeBtn = windowContent.querySelector('#homeBtn');

            let history = ['https://www.google.com'];
            let historyIndex = 0;

            const navigate = (url) => {
                if (!url.startsWith('http://') && !url.startsWith('https://')) {
                    url = 'https://www.google.com/search?q=' + encodeURIComponent(url);
                }
                
                browserFrame.src = url;
                addressBar.value = url;
                
                history = history.slice(0, historyIndex + 1);
                history.push(url);
                historyIndex = history.length - 1;
                
                backBtn.disabled = historyIndex === 0;
                forwardBtn.disabled = historyIndex === history.length - 1;
            };

            addressBar.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    navigate(addressBar.value);
                }
            });

            backBtn.addEventListener('click', () => {
                if (historyIndex > 0) {
                    historyIndex--;
                    browserFrame.src = history[historyIndex];
                    addressBar.value = history[historyIndex];
                    backBtn.disabled = historyIndex === 0;
                    forwardBtn.disabled = false;
                }
            });

            forwardBtn.addEventListener('click', () => {
                if (historyIndex < history.length - 1) {
                    historyIndex++;
                    browserFrame.src = history[historyIndex];
                    addressBar.value = history[historyIndex];
                    forwardBtn.disabled = historyIndex === history.length - 1;
                    backBtn.disabled = false;
                }
            });

            refreshBtn.addEventListener('click', () => {
                browserFrame.src = browserFrame.src;
            });

            homeBtn.addEventListener('click', () => {
                navigate('https://www.google.com');
            });
        }
    },

    files: {
        name: 'File Explorer',
        icon: '📁',
        pinned: true,
        category: 'system',
        render: (windowContent) => {
            windowContent.innerHTML = `
                <div style="display: flex; height: 100%;">
                    <div class="explorer-sidebar">
                        <div class="explorer-section">
                            <h4>Quick Access</h4>
                            <div class="explorer-item active">
                                <span class="icon">🏠</span>
                                <span>Home</span>
                            </div>
                            <div class="explorer-item">
                                <span class="icon">📄</span>
                                <span>Documents</span>
                            </div>
                            <div class="explorer-item">
                                <span class="icon">⬇️</span>
                                <span>Downloads</span>
                            </div>
                            <div class="explorer-item">
                                <span class="icon">🖼️</span>
                                <span>Pictures</span>
                            </div>
                            <div class="explorer-item">
                                <span class="icon">🎵</span>
                                <span>Music</span>
                            </div>
                            <div class="explorer-item">
                                <span class="icon">🎬</span>
                                <span>Videos</span>
                            </div>
                        </div>
                        <div class="explorer-section">
                            <h4>This PC</h4>
                            <div class="explorer-item">
                                <span class="icon">💾</span>
                                <span>Local Disk (C:)</span>
                            </div>
                        </div>
                    </div>
                    <div class="explorer-main">
                        <div class="explorer-toolbar">
                            <div class="explorer-nav-buttons">
                                <button disabled>←</button>
                                <button disabled>→</button>
                                <button>↑</button>
                            </div>
                            <div class="explorer-path">C:\\Users\\User</div>
                        </div>
                        <div class="explorer-content">
                            <div class="file-grid">
                                <div class="file-item">
                                    <span class="icon">📁</span>
                                    <span>Documents</span>
                                </div>
                                <div class="file-item">
                                    <span class="icon">📁</span>
                                    <span>Downloads</span>
                                </div>
                                <div class="file-item">
                                    <span class="icon">📁</span>
                                    <span>Pictures</span>
                                </div>
                                <div class="file-item">
                                    <span class="icon">📁</span>
                                    <span>Music</span>
                                </div>
                                <div class="file-item">
                                    <span class="icon">📁</span>
                                    <span>Videos</span>
                                </div>
                                <div class="file-item">
                                    <span class="icon">📄</span>
                                    <span>readme.txt</span>
                                </div>
                                <div class="file-item">
                                    <span class="icon">🖼️</span>
                                    <span>wallpaper.jpg</span>
                                </div>
                                <div class="file-item">
                                    <span class="icon">📊</span>
                                    <span>data.xlsx</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }
    },

    calculator: {
        name: 'Calculator',
        icon: '🔢',
        pinned: true,
        category: 'utilities',
        render: (windowContent) => {
            windowContent.innerHTML = `
                <div class="calculator-container">
                    <div class="calculator">
                        <div class="calc-display">
                            <div class="calc-expression" id="calcExpression"></div>
                            <div class="calc-result" id="calcResult">0</div>
                        </div>
                        <div class="calc-buttons">
                            <button class="calc-button clear">C</button>
                            <button class="calc-button">←</button>
                            <button class="calc-button operator">÷</button>
                            <button class="calc-button operator">×</button>
                            
                            <button class="calc-button">7</button>
                            <button class="calc-button">8</button>
                            <button class="calc-button">9</button>
                            <button class="calc-button operator">−</button>
                            
                            <button class="calc-button">4</button>
                            <button class="calc-button">5</button>
                            <button class="calc-button">6</button>
                            <button class="calc-button operator">+</button>
                            
                            <button class="calc-button">1</button>
                            <button class="calc-button">2</button>
                            <button class="calc-button">3</button>
                            <button class="calc-button equals">=</button>
                            
                            <button class="calc-button">0</button>
                            <button class="calc-button">.</button>
                        </div>
                    </div>
                </div>
            `;

            let currentValue = '0';
            let previousValue = '';
            let operator = '';
            let shouldResetDisplay = false;

            const resultDisplay = windowContent.querySelector('#calcResult');
            const expressionDisplay = windowContent.querySelector('#calcExpression');
            const buttons = windowContent.querySelectorAll('.calc-button');

            const updateDisplay = () => {
                resultDisplay.textContent = currentValue;
                expressionDisplay.textContent = previousValue + ' ' + operator;
            };

            const calculate = () => {
                const prev = parseFloat(previousValue);
                const current = parseFloat(currentValue);
                
                if (isNaN(prev) || isNaN(current)) return;
                
                let result;
                switch (operator) {
                    case '+': result = prev + current; break;
                    case '−': result = prev - current; break;
                    case '×': result = prev * current; break;
                    case '÷': result = prev / current; break;
                    default: return;
                }
                
                currentValue = result.toString();
                operator = '';
                previousValue = '';
                shouldResetDisplay = true;
            };

            buttons.forEach(button => {
                button.addEventListener('click', () => {
                    const value = button.textContent;

                    if (value >= '0' && value <= '9' || value === '.') {
                        if (shouldResetDisplay) {
                            currentValue = value;
                            shouldResetDisplay = false;
                        } else {
                            currentValue = currentValue === '0' ? value : currentValue + value;
                        }
                    } else if (value === 'C') {
                        currentValue = '0';
                        previousValue = '';
                        operator = '';
                    } else if (value === '←') {
                        currentValue = currentValue.slice(0, -1) || '0';
                    } else if (['+', '−', '×', '÷'].includes(value)) {
                        if (operator && !shouldResetDisplay) {
                            calculate();
                        }
                        operator = value;
                        previousValue = currentValue;
                        shouldResetDisplay = true;
                    } else if (value === '=') {
                        if (operator) {
                            calculate();
                        }
                    }

                    updateDisplay();
                });
            });
        }
    },

    notes: {
        name: 'Notes',
        icon: '📝',
        pinned: true,
        category: 'productivity',
        render: (windowContent) => {
            windowContent.innerHTML = `
                <div class="notes-container">
                    <div class="notes-toolbar">
                        <button id="newNote">New Note</button>
                        <button id="saveNote">Save</button>
                        <button id="boldBtn"><b>B</b></button>
                        <button id="italicBtn"><i>I</i></button>
                    </div>
                    <textarea class="notes-editor" id="notesEditor" placeholder="Start typing your notes..."></textarea>
                </div>
            `;

            const editor = windowContent.querySelector('#notesEditor');
            const saveBtn = windowContent.querySelector('#saveNote');
            const newBtn = windowContent.querySelector('#newNote');

            // Load saved note if exists
            const savedNote = localStorage.getItem('velvetOS_note');
            if (savedNote) {
                editor.value = savedNote;
            }

            saveBtn.addEventListener('click', () => {
                localStorage.setItem('velvetOS_note', editor.value);
                saveBtn.textContent = 'Saved ✓';
                setTimeout(() => {
                    saveBtn.textContent = 'Save';
                }, 2000);
            });

            newBtn.addEventListener('click', () => {
                if (confirm('Create a new note? Unsaved changes will be lost.')) {
                    editor.value = '';
                }
            });
        }
    },

    terminal: {
        name: 'Terminal',
        icon: '⌨️',
        pinned: true,
        category: 'developer',
        render: (windowContent) => {
            windowContent.innerHTML = `
                <div class="terminal-container">
                    <div class="terminal-output" id="terminalOutput">
                        <div class="terminal-line">VelvetOS Terminal [Version 1.0.0]</div>
                        <div class="terminal-line">Type 'help' for available commands.</div>
                        <div class="terminal-line"></div>
                    </div>
                    <div class="terminal-input-line">
                        <span class="prompt">user@velvetos:~$</span>
                        <input type="text" class="terminal-input" id="terminalInput" autofocus>
                    </div>
                </div>
            `;

            const output = windowContent.querySelector('#terminalOutput');
            const input = windowContent.querySelector('#terminalInput');

            const commands = {
                help: 'Available commands: help, clear, echo, date, about, ls, whoami',
                clear: () => { output.innerHTML = ''; return ''; },
                echo: (args) => args.join(' '),
                date: () => new Date().toString(),
                about: 'VelvetOS - A modern web-based operating system',
                ls: 'Documents  Downloads  Pictures  Music  Videos',
                whoami: 'user'
            };

            const addLine = (text, isCommand = false) => {
                const line = document.createElement('div');
                line.className = 'terminal-line';
                if (isCommand) {
                    line.innerHTML = `<span class="terminal-prompt">user@velvetos:~$</span> ${text}`;
                } else {
                    line.textContent = text;
                }
                output.appendChild(line);
                output.scrollTop = output.scrollHeight;
            };

            input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    const command = input.value.trim();
                    if (command) {
                        addLine(command, true);
                        
                        const [cmd, ...args] = command.split(' ');
                        const cmdLower = cmd.toLowerCase();
                        
                        if (commands[cmdLower]) {
                            const result = typeof commands[cmdLower] === 'function' 
                                ? commands[cmdLower](args) 
                                : commands[cmdLower];
                            if (result) addLine(result);
                        } else {
                            addLine(`Command not found: ${cmd}`);
                        }
                    }
                    input.value = '';
                }
            });
        }
    },

    settings: {
        name: 'Settings',
        icon: '⚙️',
        pinned: true,
        category: 'system',
        render: (windowContent) => {
            windowContent.innerHTML = `
                <div class="settings-container">
                    <div class="settings-sidebar">
                        <div class="settings-item active">
                            <span class="icon">🎨</span>
                            <span>Appearance</span>
                        </div>
                        <div class="settings-item">
                            <span class="icon">🔔</span>
                            <span>Notifications</span>
                        </div>
                        <div class="settings-item">
                            <span class="icon">🔒</span>
                            <span>Privacy</span>
                        </div>
                        <div class="settings-item">
                            <span class="icon">📶</span>
                            <span>Network</span>
                        </div>
                        <div class="settings-item">
                            <span class="icon">ℹ️</span>
                            <span>About</span>
                        </div>
                    </div>
                    <div class="settings-panel">
                        <h2>Appearance</h2>
                        <p class="subtitle">Customize how VelvetOS looks and feels</p>
                        
                        <div class="settings-group">
                            <h3>Display</h3>
                            <div class="setting-item">
                                <div class="setting-label">
                                    <div class="title">Dark Mode</div>
                                    <div class="description">Use dark theme across the system</div>
                                </div>
                                <div class="toggle on"></div>
                            </div>
                            <div class="setting-item">
                                <div class="setting-label">
                                    <div class="title">Transparency Effects</div>
                                    <div class="description">Enable glass morphism and blur effects</div>
                                </div>
                                <div class="toggle on"></div>
                            </div>
                            <div class="setting-item">
                                <div class="setting-label">
                                    <div class="title">Animations</div>
                                    <div class="description">Show animations when opening apps and windows</div>
                                </div>
                                <div class="toggle on"></div>
                            </div>
                        </div>

                        <div class="settings-group">
                            <h3>Taskbar</h3>
                            <div class="setting-item">
                                <div class="setting-label">
                                    <div class="title">Auto-hide Taskbar</div>
                                    <div class="description">Automatically hide the taskbar when not in use</div>
                                </div>
                                <div class="toggle"></div>
                            </div>
                            <div class="setting-item">
                                <div class="setting-label">
                                    <div class="title">Show Desktop Icons</div>
                                    <div class="description">Display icons on the desktop</div>
                                </div>
                                <div class="toggle on"></div>
                            </div>
                        </div>
                    </div>
                </div>
            `;

            // Toggle functionality
            const toggles = windowContent.querySelectorAll('.toggle');
            toggles.forEach(toggle => {
                toggle.addEventListener('click', () => {
                    toggle.classList.toggle('on');
                });
            });
        }
    },

    music: {
        name: 'Music',
        icon: '🎵',
        pinned: true,
        category: 'media',
        render: (windowContent) => {
            windowContent.innerHTML = `
                <div class="music-player-container">
                    <div class="album-art">🎵</div>
                    <div class="track-info">
                        <div class="track-title">Sample Track</div>
                        <div class="track-artist">Artist Name</div>
                    </div>
                    <div class="progress-bar">
                        <div class="progress-track">
                            <div class="progress-fill"></div>
                        </div>
                        <div class="progress-time">
                            <span>1:23</span>
                            <span>3:45</span>
                        </div>
                    </div>
                    <div class="player-controls">
                        <button class="control-button">⏮</button>
                        <button class="control-button play">▶</button>
                        <button class="control-button">⏭</button>
                    </div>
                </div>
            `;

            const playBtn = windowContent.querySelector('.control-button.play');
            let isPlaying = false;

            playBtn.addEventListener('click', () => {
                isPlaying = !isPlaying;
                playBtn.textContent = isPlaying ? '⏸' : '▶';
            });
        }
    },

    photos: {
        name: 'Photos',
        icon: '🖼️',
        pinned: true,
        category: 'media',
        render: (windowContent) => {
            windowContent.innerHTML = `
                <div style="padding: 24px;">
                    <h2 style="margin-bottom: 24px;">Photo Gallery</h2>
                    <div class="file-grid">
                        <div class="file-item">
                            <span class="icon" style="font-size: 80px;">🏞️</span>
                            <span>Landscape.jpg</span>
                        </div>
                        <div class="file-item">
                            <span class="icon" style="font-size: 80px;">🌅</span>
                            <span>Sunset.jpg</span>
                        </div>
                        <div class="file-item">
                            <span class="icon" style="font-size: 80px;">🌃</span>
                            <span>City.jpg</span>
                        </div>
                        <div class="file-item">
                            <span class="icon" style="font-size: 80px;">🌺</span>
                            <span>Nature.jpg</span>
                        </div>
                    </div>
                </div>
            `;
        }
    },

    taskmanager: {
        name: 'Task Manager',
        icon: '📊',
        pinned: false,
        category: 'system',
        render: (windowContent) => {
            windowContent.innerHTML = `
                <div class="task-manager-container">
                    <table class="task-table">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>CPU</th>
                                <th>Memory</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>
                                    <div class="task-name">
                                        <span class="task-icon">🌐</span>
                                        <span>Browser</span>
                                    </div>
                                </td>
                                <td>
                                    <div class="usage-bar">
                                        <div class="usage-fill" style="width: 35%"></div>
                                    </div>
                                </td>
                                <td>245 MB</td>
                                <td>Running</td>
                                <td><button class="end-task-btn">End Task</button></td>
                            </tr>
                            <tr>
                                <td>
                                    <div class="task-name">
                                        <span class="task-icon">📁</span>
                                        <span>File Explorer</span>
                                    </div>
                                </td>
                                <td>
                                    <div class="usage-bar">
                                        <div class="usage-fill" style="width: 12%"></div>
                                    </div>
                                </td>
                                <td>128 MB</td>
                                <td>Running</td>
                                <td><button class="end-task-btn">End Task</button></td>
                            </tr>
                            <tr>
                                <td>
                                    <div class="task-name">
                                        <span class="task-icon">⚙️</span>
                                        <span>System</span>
                                    </div>
                                </td>
                                <td>
                                    <div class="usage-bar">
                                        <div class="usage-fill" style="width: 8%"></div>
                                    </div>
                                </td>
                                <td>92 MB</td>
                                <td>Running</td>
                                <td><button class="end-task-btn" disabled>End Task</button></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            `;
        }
    },

    clock: {
        name: 'Clock',
        icon: '🕐',
        pinned: false,
        category: 'utilities',
        render: (windowContent) => {
            windowContent.innerHTML = `
                <div class="clock-container">
                    <div class="clock-display" id="clockTime">00:00:00</div>
                    <div class="clock-date" id="clockDate">Monday, January 1, 2024</div>
                    <div class="clock-timezone">Local Time</div>
                </div>
            `;

            const clockTime = windowContent.querySelector('#clockTime');
            const clockDate = windowContent.querySelector('#clockDate');

            const updateClock = () => {
                const now = new Date();
                clockTime.textContent = now.toLocaleTimeString('en-US', { hour12: false });
                clockDate.textContent = now.toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                });
            };

            updateClock();
            setInterval(updateClock, 1000);
        }
    },

    calendar: {
        name: 'Calendar',
        icon: '📅',
        pinned: false,
        category: 'productivity',
        render: (windowContent) => {
            windowContent.innerHTML = `
                <div style="padding: 24px;">
                    <h2 style="margin-bottom: 24px; text-align: center;">January 2024</h2>
                    <div style="display: grid; grid-template-columns: repeat(7, 1fr); gap: 8px; text-align: center;">
                        ${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => 
                            `<div style="padding: 12px; font-weight: 600; color: var(--text-muted);">${day}</div>`
                        ).join('')}
                        ${Array.from({length: 31}, (_, i) => 
                            `<div style="padding: 16px; background: var(--bg-secondary); border-radius: 8px; cursor: pointer; transition: all 0.2s;" onmouseover="this.style.background='var(--bg-tertiary)'" onmouseout="this.style.background='var(--bg-secondary)'">${i + 1}</div>`
                        ).join('')}
                    </div>
                </div>
            `;
        }
    },

    paint: {
        name: 'Paint',
        icon: '🎨',
        pinned: false,
        category: 'creative',
        render: (windowContent) => {
            windowContent.innerHTML = `
                <div style="display: flex; flex-direction: column; height: 100%;">
                    <div style="padding: 12px; background: var(--bg-secondary); border-bottom: 1px solid var(--border); display: flex; gap: 12px;">
                        <input type="color" value="#00e5ff" id="colorPicker" style="width: 40px; height: 40px; border: none; border-radius: 8px; cursor: pointer;">
                        <button style="padding: 8px 16px; background: var(--bg-tertiary); border: 1px solid var(--border); border-radius: 8px; color: var(--text-primary); cursor: pointer;">Clear</button>
                        <button style="padding: 8px 16px; background: var(--bg-tertiary); border: 1px solid var(--border); border-radius: 8px; color: var(--text-primary); cursor: pointer;">Save</button>
                    </div>
                    <canvas id="paintCanvas" style="flex: 1; cursor: crosshair; background: white;"></canvas>
                </div>
            `;

            const canvas = windowContent.querySelector('#paintCanvas');
            const ctx = canvas.getContext('2d');
            const colorPicker = windowContent.querySelector('#colorPicker');
            
            canvas.width = canvas.offsetWidth;
            canvas.height = canvas.offsetHeight;

            let isDrawing = false;
            let lastX = 0;
            let lastY = 0;

            canvas.addEventListener('mousedown', (e) => {
                isDrawing = true;
                [lastX, lastY] = [e.offsetX, e.offsetY];
            });

            canvas.addEventListener('mousemove', (e) => {
                if (!isDrawing) return;
                ctx.strokeStyle = colorPicker.value;
                ctx.lineWidth = 3;
                ctx.lineCap = 'round';
                ctx.beginPath();
                ctx.moveTo(lastX, lastY);
                ctx.lineTo(e.offsetX, e.offsetY);
                ctx.stroke();
                [lastX, lastY] = [e.offsetX, e.offsetY];
            });

            canvas.addEventListener('mouseup', () => isDrawing = false);
            canvas.addEventListener('mouseout', () => isDrawing = false);

            const clearBtn = windowContent.querySelectorAll('button')[0];
            clearBtn.addEventListener('click', () => {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
            });
        }
    }
};
