const output = document.getElementById('output');
const headerBlock = document.getElementById('terminal-header-block');
const commandsBlock = document.getElementById('terminal-commands-block');
let activeOutputContainer = headerBlock;
const input = document.getElementById('terminal-input');
const typedText = document.getElementById('typed-text');
const blockCursor = document.getElementById('block-cursor');
const promptText = document.getElementById('prompt-text');
const commandHistory = [];
let historyIndex = -1;
let currentDirectory = '~';

const commands = {
            help: `
<span class="command-list">Available commands:</span><br>
  <span class="success">about</span>       - Learn more about me <br>
  <span class="success">skills</span>      - View my technical skills<br>
  <span class="success">projects</span>    - See my projects<br>
  <span class="success">experience</span>  - View my work experience<br>
  <span class="success">education</span>   - View my education<br>
  <span class="success">contact</span>     - Get my contact information<br>
  <span class="success">social</span>      - View my social media links<br>
  <span class="success">resume</span>      - Download my resume<br>
  <span class="success">clear</span>       - Clear the terminal<br>
  <span class="success">help</span>        - Show this help message<br>
  
<span class="command-list">Terminal commands:</span><br>
  <span class="success">ls</span>          - List available sections<br>
  <span class="success">cd</span>          - Change directory (usage: cd [dir])<br>
  <span class="success">pwd</span>         - Print working directory<br>
  <span class="success">whoami</span>      - Display current user<br>
  <span class="success">date</span>        - Show current date and time<br>
  <span class="success">echo</span>        - Print a message (usage: echo [message])<br>
  <span class="success">cat</span>         - Display content (usage: cat [section])<br>
  <span class="success">sudo</span>        - Execute command as superuser<br>
  <span class="success">mkdir</span>       - Create a directory<br>
`,
            about: `
<span class="info">About Me:</span>

Hi there, I'm <span class="success">Ujjwal Kishor</span>.
I am pursuing a Bachelor of Technology with a strong passion for software engineering.

While I prioritize deep practical application over rote theory, I have a genuine love for solving complex challenges. This hands-on mindset is what drove me to specialize in <span class="success">Data Structures and Algorithms</span>.

Driven by curiosity, I enjoy exploring new technologies and building functional projects. For instance, I designed and deployed a custom <span class="success">Telegram Bot</span> integrated with <span class="success">n8n</span> workflow automation. 

In addition to backend engineering, I have experience in UI/UX design workflows using <span class="success">Figma</span> and am currently expanding my enterprise skillset with <span class="success">Spring Boot</span>.
`,
            skills: `
<span class="info">Technical Skills:</span><br>

<span class="success">Languages:</span>
  <span class="skill-badge lang"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" alt="HTML">Html</span>
  <span class="skill-badge lang"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" alt="CSS">CSS</span>
  <span class="skill-badge lang"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" alt="Java">Java</span>
<br>
<span class="success">Database:</span>
  <span class="skill-badge db"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" alt="MySQL">Mysql</span>
<br>
<span class="success">Prominent in :</span>
  <span class="skill-badge strength">Data Structure & Algorithm</span>
<br>
<span class="success">Tools used:</span>
  <span class="skill-badge tool"><img src="https://upload.wikimedia.org/wikipedia/commons/1/19/LeetCode_logo_black.png" alt="LeetCode" class="invert-icon">LeetCode</span>
  <span class="skill-badge tool">👨‍🍳 codechef</span>
  <span class="skill-badge tool"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/intellij/intellij-original.svg" alt="Intellij">Intellij</span>
  <span class="skill-badge tool">⚙️ n8n</span>
  <span class="skill-badge tool"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" alt="github" class="invert-icon">github</span>
<br>
<span class="success">other skills:</span>
  <span class="skill-badge lang"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg" alt="springboot">springboot</span>
`,
            projects: `
<span class="info">Featured Projects Database:</span>

<span class="success">============================================================</span>
<span class="success">[01] DIGITAL CLOCK (High-Fidelity CSS & Frontend Design)</span>
<span class="success">============================================================</span>
<br>
  <span class="info">• Description:</span> An aesthetically optimized, pixel-perfect digital clock display featuring advanced responsive layout engines, hardware-accelerated animations, and sleek futuristic glows.
  <span class="info">• Key Features:</span>
    - Modern Glassmorphism & cyber-neon lighting styles
    - High-fidelity 12/24 hour display toggle layouts
    - Fully responsive chassis scaling with viewport aspect ratio locks
  <span class="info">• Technology:</span> Vanilla CSS3 (Custom Variables, Flexbox/Grid, Keyframe Animations), HTML5, ES6 JavaScript
<br>
  <span class="info">• Deployments:</span>
    - <span class="success">Live Demo:</span>   <a href="https://darkenyt4449.github.io/Clock_shift/" target="_blank" class="link">[Launch Application]</a>
    - <span class="success">Source Code:</span> <a href="https://github.com/darkenyt4449/Clock_shift" target="_blank" class="link">[GitHub Repository]</a>

<br>
<span class="success">============================================================</span>
<span class="success">[02] MEDIBRIDGE - Online Healthcare Platform</span>
<span class="success">============================================================</span>
<br>
  <span class="info">• Description:</span> A comprehensive full-stack medical network connecting patients, registered doctors, and care providers for virtual diagnosis, scheduling, and prescription flows.
  <span class="info">• Key Features:</span>
    - HIPAA-compliant secure patient-doctor chat panels
    - Live calendar slot booking and appointment scheduling
    - Digital prescription management with database auditing
  <span class="info">• Technology:</span> Node.js, Express.js, MySQL Database, REST APIs
<br>
  <span class="info">• Deployments:</span>
    - <span class="success">Live Demo:</span>   <a href="PLACEHOLDER_MEDIBRIDGE_WORKING_URL" target="_blank" class="link">[N/A]</a>
    - <span class="success">Source Code:</span> <a href="PLACEHOLDER_MEDIBRIDGE_GITHUB_URL" target="_blank" class="link">[N/A]</a>

<br>
<span class="success">============================================================</span>
<span class="success">[03] EXPENSE CALCULATOR (Google Sheets API Integration)</span>
<span class="success">============================================================</span>
<br>
  <span class="info">• Description:</span> A smart financial dashboard utility that tracks daily expenditure items and automatically syncs records directly with cloud-hosted spreadsheets for instant consolidation.
  <span class="info">• Key Features:</span>
    - Real-time OAuth2 spreadsheet communication API pipeline
    - Auto-calculating formula columns with live sheet rendering
    - Category-themed interactive expense ledger interface
  <span class="info">• Technology:</span> JavaScript (ES6), HTML5, Vanilla CSS3, Google Sheets API
<br>
  <span class="info">• Deployments:</span>
    - <span class="success">Live Demo:</span>   <a href="PLACEHOLDER_EXPENSE_CALCULATOR_WORKING_URL" target="_blank" class="link">[Launch Application]</a>
    - <span class="success">Source Code:</span> <a href="PLACEHOLDER_EXPENSE_CALCULATOR_GITHUB_URL" target="_blank" class="link">[GitHub Repository]</a>
`,
            experience: `
<span class="info">Work Experience:</span>

<div class="timeline">
  <div class="timeline-item">
    <div class="timeline-dot"></div>
    <div class="timeline-content">
      <span class="success">Art Club Student Representative</span> @ College / University
      <div class="timeline-date">📅 Aug 2023 – Aug 2025</div>
      <div class="timeline-desc">
        • Represented students in art club meetings and activities<br>
        • Assisted in organizing art events, workshops, and exhibitions<br>
        • Coordinated communication between students and club coordinators<br>
        • Encouraged student participation in creative and cultural programs
      </div>
    </div>
  </div>
</div>

`,
            education: `
<span class="info">Education:</span>

<span class="success">Secondary School (10th Board)</span><br>
St. Paul High School<br>
📅 2021<br>
Percentage: 80.6%

<br><br>

<span class="success">Higher Secondary (12th Board)</span><br>
Gurukul Vidyapeeth<br>
📅 2023<br>
Percentage: 70.6%

<br><br>

<span class="success">Bachelor of Technology (Computer Science)</span><br>
C. V. Raman Global University<br>
📅 Pursuing<br>
Current CGPA: 7.9 GPA
`,
            contact: `
<span class="info">Contact Information:</span><br>

Phone:    <a href="tel:+919934806992" class="link">+91 9934806992</a><br>
Email:    <a href="mailto:nirmalhajipur@gmail.com" class="link">nirmalhajipur@gmail.com</a><br>
GitHub:   <a href="https://github.com/darkenyt4449" target="_blank" class="link">Admin github</a>
`,
            social: `
<span class="info">Social Media:</span><br>

Instagram:  
<a href="https://www.instagram.com/ujjwal_kishor_singh?igsh=ZDdueTFsZHdnbTR1" target="_blank" class="link">
  instagram.com
</a>

<br>

Twitter:  
<a href="https://x.com/_Kishor_Singh_" target="_blank" class="link">
  twitter.com
</a>

`,
            resume: `
<span class="success">📄 Resume download initiated...</span>

You can download my resume here:
<a href="https://drive.google.com/file/d/1a7TiynaeplcYxWm1WY_N30DLmZPjYQul/view?usp=sharing" class="link">[Download PDF Resume]</a>
`,
            ls: `
<span class="info">Available sections:</span>

📁 about          📁 skills         📁 projects
📁 experience     📁 education      📁 contact
📁 social         📁 resume

Type any section name to view its contents.
`,
            pwd: `
<span class="success">/home/uks/portfolio</span>
`,
            whoami: `
<span class="success">visitor</span>

You are currently browsing Ujjwal's portfolio as a guest user.
Type '<span class="success">about</span>' to learn more about the owner of this portfolio.
`,
            date: `
<span class="success">${new Date().toLocaleString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit'
            })}</span>
`,
            sudo: `<span class="error">visitor is not in the sudoers file. This incident will be reported.</span>`,
            mkdir: `<span class="error">mkdir: cannot create directory: Permission denied</span>`,
            clear: 'CLEAR_SCREEN'
        };

let isTyping = false;

function tokenizeHtml(html) {
    const tokens = [];
    let i = 0;
    while (i < html.length) {
        if (html[i] === '<') {
            let tag = '';
            while (i < html.length && html[i] !== '>') {
                tag += html[i];
                i++;
            }
            if (i < html.length) {
                tag += html[i];
                i++;
            }
            tokens.push(tag);
        } else {
            let text = '';
            while (i < html.length && html[i] !== '<') {
                text += html[i];
                i++;
            }
            const matches = text.match(/\s+|\S+/g) || [];
            tokens.push(...matches);
        }
    }
    return tokens;
}

function printOutput(text, className = '', instant = false) {
    return new Promise((resolve) => {
        const line = document.createElement('div');
        line.className = `output-line ${className}`;
        const container = activeOutputContainer || output;
        container.appendChild(line);
        
        if (instant) {
            line.innerHTML = text;
            output.scrollTop = output.scrollHeight;
            resolve();
            return;
        }
        
        const tokens = tokenizeHtml(text);
        let tokenIndex = 0;
        let currentHtml = '';
        const wordSpeed = 30; // Milliseconds per word/space token
        
        function type() {
            if (tokenIndex < tokens.length) {
                const token = tokens[tokenIndex];
                currentHtml += token;
                line.innerHTML = currentHtml;
                output.scrollTop = output.scrollHeight;
                tokenIndex++;
                
                // If the token is an HTML tag, process the next token immediately
                // to prevent temporary invalid HTML flashes.
                if (token.startsWith('<') && token.endsWith('>')) {
                    type();
                } else {
                    setTimeout(type, wordSpeed);
                }
            } else {
                line.innerHTML = text;
                resolve();
            }
        }
        
        type();
    });
}

async function handleCommand(cmd) {
    const trimmedCmd = cmd.trim().toLowerCase();
    const parts = cmd.trim().split(' ');
    const mainCmd = parts[0].toLowerCase();
    const args = parts.slice(1);
    
    await printOutput(`<span class="prompt-user">visitor@portfolio</span><span class="prompt-char">:</span><span class="prompt-dir">${currentDirectory}</span><span class="prompt-char">$</span> <span class="command">${cmd}</span>`, '', true);
    
    if (trimmedCmd === '') {
        return;
    }
    
    if (trimmedCmd === 'clear' || trimmedCmd === 'cls') {
        if (commandsBlock) commandsBlock.innerHTML = '';
        return;
    }
    
    // Handle cd command
    if (mainCmd === 'cd') {
        if (args.length === 0 || args[0] === '~') {
            currentDirectory = '~';
        } else if (args[0] === '..') {
            const dirs = currentDirectory.split('/');
            if (dirs.length > 1) {
                dirs.pop();
                currentDirectory = dirs.join('/');
            } else {
                currentDirectory = '~';
            }
        } else {
            const dir = args[0];
            if (currentDirectory === '~') {
                currentDirectory = '~/' + dir;
            } else {
                currentDirectory = currentDirectory + '/' + dir;
            }
        }
        promptText.innerHTML = `<span class="prompt-user">visitor@portfolio</span><span class="prompt-char">:</span><span class="prompt-dir">${currentDirectory}</span><span class="prompt-char">$</span>`;
        return;
    }
    
    // Handle echo command
    if (mainCmd === 'echo') {
        if (args.length === 0) {
            await printOutput('');
            input.focus();
            return;
        }
        const message = args.join(' ');
        await printOutput(`<span class="success">${message}</span>`);
        input.focus();
        return;
    }
    
    // Handle cat command
    if (mainCmd === 'cat') {
        if (args.length === 0) {
            await printOutput(`<span class="error">cat: missing operand</span>\nUsage: cat [section]\nExample: cat about`);
            input.focus();
            return;
        }
        const section = args[0].toLowerCase();
        if (commands[section] && commands[section] !== 'CLEAR_SCREEN') {
            isTyping = true;
            input.disabled = true;
            await printOutput(commands[section]);
            isTyping = false;
            input.disabled = false;
            input.focus();
            return;
        } else {
            await printOutput(`<span class="error">cat: ${args[0]}: No such section</span>\nType '<span class="success">ls</span>' to see available sections.`);
            input.focus();
            return;
        }
    }
    
    isTyping = true;
    input.disabled = true;
    
    if (commands[trimmedCmd]) {
        if (commands[trimmedCmd] === 'CLEAR_SCREEN') {
            if (commandsBlock) commandsBlock.innerHTML = '';
        } else {
            await printOutput(commands[trimmedCmd]);
        }
    } else {
        await printOutput(`<span class="error">Command not found: ${cmd}</span>\nType '<span class="success">help</span>' to see available commands.`, 'error');
    }
    
    isTyping = false;
    input.disabled = false;
    input.focus();
}

async function init() {
    activeOutputContainer = headerBlock;
    input.disabled = true;
    input.value = '';
    typedText.textContent = '';
    
    const bootSequence = [
        "Initializing Linux kernel...",
        "<span class=\"success\">[  OK  ]</span> Mounted Root File System.",
        "<span class=\"success\">[  OK  ]</span> Started System Logging Service.",
        "<span class=\"success\">[  OK  ]</span> Reached target Network is Online.",
        "Starting User Manager for UID 1000...",
        "<span class=\"success\">[  OK  ]</span> Started User Manager for UID 1000.",
        "Starting X11 Display Manager...",
        "Loading Ujjwal's Portfolio Modules..."
    ];

    for (const msg of bootSequence) {
        await printOutput(`<span class="info">${msg}</span>`, '', true);
        await new Promise(r => setTimeout(r, Math.random() * 150 + 50));
    }
    await printOutput('<br>', '', true);
    await printOutput(`<span class="success">Welcome to Ujjwal's Portfolio Terminal!</span>\n`);
    await printOutput(`Type '<span class="success">help</span>' to see available commands.\n`);
    
    activeOutputContainer = commandsBlock;
    input.disabled = false;
    input.focus();
}

input.addEventListener('input', () => {
    typedText.textContent = input.value;
});

input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        if (isTyping) {
            e.preventDefault();
            return;
        }
        const cmd = input.value;
        if (cmd.trim() !== '') {
            commandHistory.unshift(cmd);
            historyIndex = -1;
        }
        handleCommand(cmd);
        input.value = '';
        typedText.textContent = '';
    } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (historyIndex < commandHistory.length - 1) {
            historyIndex++;
            input.value = commandHistory[historyIndex];
            typedText.textContent = input.value;
        }
    } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (historyIndex > 0) {
            historyIndex--;
            input.value = commandHistory[historyIndex];
            typedText.textContent = input.value;
        } else {
            historyIndex = -1;
            input.value = '';
            typedText.textContent = '';
        }
    } else if (e.key === 'Tab') {
        e.preventDefault();
        const partial = input.value.toLowerCase();
        const matches = Object.keys(commands).filter(cmd => cmd.startsWith(partial));
        if (matches.length === 1) {
            input.value = matches[0];
            typedText.textContent = input.value;
        } else if (matches.length > 1) {
            printOutput(`\n<span class="info">Available commands:</span> ${matches.join(', ')}`, '', true);
        }
    }
});

// Keep input focused
document.addEventListener('click', () => {
    input.focus();
});

// Initialize terminal
init();
input.focus();

// Sidebar Live Clock Update
const sidebarTime = document.getElementById('sidebar-time');
if (sidebarTime) {
    const updateSidebarTime = () => {
        const now = new Date();
        const timeStr = now.toLocaleTimeString('en-US', { 
            hour: '2-digit', 
            minute: '2-digit', 
            second: '2-digit',
            hour12: false 
        });
        sidebarTime.textContent = `SYS.TIME: ${timeStr}`;
    };
    updateSidebarTime();
    setInterval(updateSidebarTime, 1000);
}