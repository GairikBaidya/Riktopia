/* ========================================
   PORTFOLIO — Gairik Baidya
   Interactive Features & Animations
   ======================================== */

(function () {
  'use strict';

  // ==================== CONFIGURATION ====================
  const CONFIG = {
    name: 'Gairik Baidya',
    terminalLines: [
      '> initializing system...',
      '> loading modules: [cloud, fullstack]',
      '> connecting to github.com/GairikBaidya...',
      '> fetching repositories...',
      '> compiling portfolio assets...',
      '> provisioning aws vpc + ec2...',
      '> calibrating gesture recognition...',
      '> loading event-driven data pipeline...',
      '> syncing collaborative editor (yjs crdts)...',
      '> rendering interface...',
      '> system ready.',
      '',
      '> welcome to gairik\'s corner of the internet.',
    ],
    techStack: [
      // Languages
      { name: 'JavaScript', icon: 'javascript', marquee: true },
      { name: 'Python', icon: 'python', marquee: true },
      { name: 'SQL', icon: 'mysql' },

      // Frontend
      { name: 'React.js', icon: 'react', marquee: true },
      { name: 'Next.js', icon: 'nextdotjs', marquee: true },
      { name: 'Tailwind CSS', icon: 'tailwindcss', marquee: true },
      { name: 'HTML5', icon: 'html5' },
      { name: 'CSS3', icon: 'css3' },

      // Backend
      { name: 'Node.js', icon: 'nodedotjs', marquee: true },
      { name: 'REST APIs', icon: 'postman' },

      // Databases
      { name: 'MySQL', icon: 'mysql', marquee: true },
      { name: 'MongoDB', icon: 'mongodb', marquee: true },

      // Cloud & Tools
      { name: 'AWS', icon: 'amazonwebservices', marquee: true },
      { name: 'Docker', icon: 'docker', marquee: true },
      { name: 'GitHub', icon: 'github', marquee: true },
      { name: 'Linux', icon: 'linux', marquee: true },
      { name: 'VS Code', icon: 'visualstudiocode' }
    ],
    techStackCategories: {
      'Languages': ['JavaScript', 'Python', 'SQL'],
      'Frontend': ['React.js', 'Next.js', 'Tailwind CSS', 'HTML5', 'CSS3'],
      'Backend': ['Node.js', 'REST APIs'],
      'Databases': ['MySQL', 'MongoDB'],
      'Cloud & Tools': ['AWS', 'Docker', 'GitHub', 'Linux', 'VS Code']
    },
    interests: [
      { label: 'Gaming', emoji: 'https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Activities/Video%20Game.png' },
      { label: 'Music', emoji: 'https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Objects/Headphone.png' },
      { label: 'Coding', emoji: 'https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Objects/Keyboard.png' },
      { label: 'Photography', emoji: 'https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Objects/Camera%20with%20Flash.png' },
      { label: 'Travel', emoji: 'https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Travel%20and%20places/Racing%20Car.png' },
      { label: 'Movies', emoji: 'https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Objects/Clapper%20Board.png' },
      { label: 'Cooking', emoji: 'https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Food/Cooking.png' },
      { label: 'Sports', emoji: 'https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Activities/Soccer%20Ball.png' },
    ],
    experience: [
      {
        id: 'exp-1',
        company: 'Workmates Core2Cloud Solution Ltd',
        role: 'Cloud Engineer Intern',
        period: 'May 2026 - July 2026',
        bullets: [
          'Set up AWS VPC infrastructure with public and private subnets, created EC2 instances on Amazon Linux and Windows, and hosted a website using Route 53 DNS with a custom domain.',
          'Built a serverless pipeline using S3, Lambda, and API Gateway that automatically processes uploaded CSV files and sends email notifications through SNS.',
          'Configured IAM roles and CloudWatch logs to keep the system secure, monitored, and free from hardcoded credentials.'
        ]
      },
      {
        id: 'exp-2',
        company: 'VaultofCodes',
        role: 'Web Development Internship',
        period: 'Aug 2025 - Sep 2025',
        bullets: [
          'Built responsive web pages using React.js and Tailwind CSS, focusing on reusable components that work well across different devices.',
          'Worked closely with the design and development team to turn UI designs into functional, accurate web pages.'
        ]
      },
      {
        id: 'exp-3',
        company: 'Webguru Infosystems',
        role: 'Backend Developer Intern',
        period: 'Nov 2024 - Jan 2025',
        bullets: [
          'Built REST APIs using Node.js and Express, and worked with MongoDB to store and retrieve data efficiently for the application.',
          'Tested and debugged backend features to make sure the APIs worked correctly and handled errors properly.'
        ]
      }
    ],
    projects: [
      {
        title: 'Event Driven Data Ingestion Pipeline',
        badge: 'Cloud',
        badgeClass: 'badge-cloud',
        desc: 'Serverless pipeline on AWS that automatically processes uploaded CSV files using S3, Lambda, and API Gateway, storing records in a MySQL database. IAM and CloudWatch keep the system secure and monitored, with SNS sending an email notification after each successful upload.',
        tech: ['awslambda', 'amazons3', 'amazonwebservices', 'amazonwebservices', 'mysql', 'python'],
        link: 'https://github.com/GairikBaidya/AWS-Event-Driven-Data-Ingestion-Pipeline'
      },
      {
        title: 'Real-Time Hand Gesture Recognition Web App',
        badge: 'AI/CV',
        badgeClass: 'badge-ai',
        desc: 'Browser app that recognizes 10 hand gestures in real time using React, TypeScript, and Google MediaPipe, running fully client-side with live visual feedback.',
        tech: ['react', 'typescript', 'vite', 'tailwindcss'],
        link: 'https://github.com/GairikBaidya/GestureIQ-real-time-hand-gesture-recognition-web-app'
      },
      {
        title: 'Multimodal Sentiment Analysis',
        badge: 'AI/NLP',
        badgeClass: 'badge-ml',
        desc: 'Emotion detection platform combining text, audio, and video signals using machine learning pipelines and transformer models for high-accuracy sentimental context.',
        tech: ['python', 'streamlit', 'opencv', 'tensorflow'],
        link: 'https://github.com/GairikBaidya/Multimodal-Sentiment-Analysis'
      },
      {
        title: 'Real Time Collaborative Web IDE',
        badge: 'Web IDE',
        badgeClass: 'badge-web',
        desc: 'Real-time collaborative code editor where multiple users can write and edit code together in the same room, similar to Google Docs but for code. Yjs CRDTs and Socket.IO for conflict-free live sync, Monaco Editor for the coding interface, deployed on AWS EC2 with Docker.',
        tech: ['react', 'nodedotjs', 'socketdotio', 'docker'],
        link: 'https://github.com/GairikBaidya/CollabCode-Real-Time-Collaborative-Web-IDE'
      },
      {
        title: 'SnapCart',
        badge: 'Full Stack',
        badgeClass: 'badge-web',
        desc: 'Full-stack grocery e-commerce app with instant cart synchronization, order tracking, and mock payment gateway integration.',
        tech: ['react', 'nodedotjs', 'express', 'mongodb'],
        link: 'https://github.com/GairikBaidya/SnapCart-Full-Stack-Grocery-Delivery-Website'
      },
      {
        title: 'Online Payments Fraud Detection',
        badge: 'AI/ML',
        badgeClass: 'badge-ai',
        desc: 'Machine learning classification model achieving 99.7% accuracy detecting fraudulent transaction patterns using XGBoost and robust feature engineering.',
        tech: ['python', 'scikitlearn', 'jupyter', 'pandas'],
        link: 'https://github.com/GairikBaidya/Online-Payments-Fraud-Detection'
      },
      {
        title: 'PocketWise',
        badge: 'Finance',
        badgeClass: 'badge-tool',
        desc: 'Sleek personal finance tracking tool featuring smart budget categorization, savings analytics reports, and local data persistence.',
        tech: ['javascript', 'html5', 'css3'],
        link: 'https://github.com/GairikBaidya/PocketWise'
      },
      {
        title: 'MarkFlow',
        badge: 'Tool',
        badgeClass: 'badge-tool',
        desc: 'Split-screen markdown editor featuring live HTML preview rendering, syntax highlighting, and export to PDF.',
        tech: ['react', 'html5', 'css3', 'markdown'],
        link: 'https://github.com/GairikBaidya/MarkFlow-MarkDown-Editor'
      }
    ]
  };

  // ==================== TERMINAL LOADER ====================
  let terminalCompleted = false;

  function runTerminal() {
    const loader = document.getElementById('terminal-loader');
    const container = document.getElementById('terminal-lines');
    const cursor = container.querySelector('.terminal-cursor');
    let lineIndex = 0;
    let timeoutId = null;

    function completeTerminal() {
      if (terminalCompleted) return;
      terminalCompleted = true;
      if (timeoutId) clearTimeout(timeoutId);
      
      if (loader) {
        loader.classList.add('fade-out');
      }
      setTimeout(() => {
        if (loader) loader.style.display = 'none';
        showMainContent();
      }, 500);
    }

    function addLine() {
      if (lineIndex >= CONFIG.terminalLines.length) {
        timeoutId = setTimeout(completeTerminal, 600);
        return;
      }

      const line = document.createElement('div');
      line.className = 'line';
      line.textContent = CONFIG.terminalLines[lineIndex];
      if (container && cursor) {
        container.insertBefore(line, cursor);
        container.scrollTop = container.scrollHeight;
      }
      lineIndex++;

      const delay = 100 + Math.random() * 150;
      timeoutId = setTimeout(addLine, delay);
    }

    // Add click to skip listener
    if (loader) {
      loader.addEventListener('click', completeTerminal);
    }

    timeoutId = setTimeout(addLine, 500);
  }

  // ==================== MAIN CONTENT REVEAL ====================
  function showMainContent() {
    const main = document.getElementById('main-content');
    main.classList.add('visible');
    animateNameHeading();
    initScrollAnimations();
  }

  // ==================== NAME HEADING ANIMATION ====================
  function animateNameHeading() {
    const heading = document.getElementById('name-heading');
    const name = CONFIG.name;
    heading.innerHTML = '';

    const chars = name.split('').map((char, i) => {
      const span = document.createElement('span');
      span.className = 'char';
      span.textContent = char === ' ' ? '\u00A0' : char;
      heading.appendChild(span);
      return span;
    });

    chars.forEach((span, i) => {
      setTimeout(() => {
        span.classList.add('visible');
      }, 100 + i * 50);
    });
  }

  // ==================== THEME TOGGLE ====================
  function initTheme() {
    const saved = localStorage.getItem('portfolio-theme');
    const theme = saved || 'dark';
    document.documentElement.setAttribute('data-theme', theme);
    updateThemeIcons(theme);
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('portfolio-theme', next);
    updateThemeIcons(next);
  }

  function updateThemeIcons(theme) {
    const sunTop = document.getElementById('theme-icon-sun');
    const moonTop = document.getElementById('theme-icon-moon');
    const sunDock = document.getElementById('dock-theme-sun');
    const moonDock = document.getElementById('dock-theme-moon');

    if (theme === 'dark') {
      if (sunTop) sunTop.style.display = 'none';
      if (moonTop) moonTop.style.display = 'block';
      if (sunDock) sunDock.style.display = 'none';
      if (moonDock) moonDock.style.display = 'block';
    } else {
      if (sunTop) sunTop.style.display = 'block';
      if (moonTop) moonTop.style.display = 'none';
      if (sunDock) sunDock.style.display = 'block';
      if (moonDock) moonDock.style.display = 'none';
    }
  }

  // ==================== LIVE CLOCK (IST) ====================
  function updateClock() {
    // Skip work entirely when the tab is hidden — saves CPU + battery.
    if (document.hidden) return;
    const now = new Date();
    const ist = new Date(now.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }));
    const h = String(ist.getHours()).padStart(2, '0');
    const m = String(ist.getMinutes()).padStart(2, '0');
    const s = String(ist.getSeconds()).padStart(2, '0');
    const el = document.getElementById('clock-display');
    if (el) el.textContent = `${h}:${m}:${s}`;
  }

  // ==================== POMODORO TIMER ====================
  const Pomodoro = {
    focusDuration: 25 * 60,
    breakDuration: 5 * 60,
    remaining: 25 * 60,
    isRunning: false,
    isFocus: true,
    interval: null,

    display() {
      const min = String(Math.floor(this.remaining / 60)).padStart(2, '0');
      const sec = String(this.remaining % 60).padStart(2, '0');
      const el = document.getElementById('pomo-display');
      if (el) el.textContent = `${min}:${sec}`;

      // Update page tab title dynamically with Pomodoro details
      if (this.isRunning) {
        const modeLabel = this.isFocus ? 'Focus' : 'Break';
        document.title = `(${min}:${sec}) ${modeLabel} | ${CONFIG.name}`;
      } else {
        document.title = `${CONFIG.name} | Software Developer`;
      }
    },

    start() {
      if (this.isRunning) {
        this.pause();
        return;
      }
      this.isRunning = true;
      this.updateStartIcon();
      this.interval = setInterval(() => {
        this.remaining--;
        this.display();
        if (this.remaining <= 0) {
          this.switchMode();
        }
      }, 1000);
    },

    pause() {
      this.isRunning = false;
      clearInterval(this.interval);
      this.updateStartIcon();
      this.display(); // Reset page tab title
    },

    reset() {
      this.pause();
      this.remaining = this.isFocus ? this.focusDuration : this.breakDuration;
      this.display();
    },

    switchMode() {
      this.pause();
      this.isFocus = !this.isFocus;
      this.remaining = this.isFocus ? this.focusDuration : this.breakDuration;
      this.display();
      this.updateModeBtn();
    },

    toggleMode() {
      this.pause();
      this.isFocus = !this.isFocus;
      this.remaining = this.isFocus ? this.focusDuration : this.breakDuration;
      this.display();
      this.updateModeBtn();
    },

    updateModeBtn() {
      const btn = document.getElementById('pomo-mode');
      if (btn) {
        btn.textContent = this.isFocus ? 'Focus' : 'Break';
        btn.className = 'pomo-mode-btn ' + (this.isFocus ? 'focus' : 'break-mode');
      }
    },

    updateStartIcon() {
      const btn = document.getElementById('pomo-start');
      if (!btn) return;
      if (this.isRunning) {
        btn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="14" y="4" width="4" height="16" rx="1"></rect><rect x="6" y="4" width="4" height="16" rx="1"></rect></svg>`;
      } else {
        btn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"></path></svg>`;
      }
    }
  };

  // ==================== LOFI MUSIC ====================
  let lofiPlaying = false;

  function toggleLofi() {
    const audio = document.getElementById('lofi-audio');
    const headerBtn = document.getElementById('lofi-btn');
    const dockIndicator = document.getElementById('dock-lofi-indicator');

    if (!audio) return;

    if (lofiPlaying) {
      audio.pause();
      lofiPlaying = false;
      if (headerBtn) headerBtn.classList.remove('playing');
      if (dockIndicator) dockIndicator.classList.remove('active');
    } else {
      audio.volume = 0.3;
      audio.play().catch(() => { });
      lofiPlaying = true;
      if (headerBtn) headerBtn.classList.add('playing');
      if (dockIndicator) dockIndicator.classList.add('active');
    }
  }

  // ==================== AVATAR AURA MODE ====================
  function initAura() {
    const btn = document.getElementById('avatar-btn');
    if (!btn) return;
    btn.addEventListener('click', () => {
      btn.classList.toggle('aura-active');
    });
  }

  // ==================== EXPAND / COLLAPSE ====================
  window.toggleExpand = function (id, btn) {
    const el = document.getElementById(id);
    if (!el) return;
    const isExpanded = el.classList.toggle('expanded');
    if (btn) {
      btn.classList.toggle('expanded', isExpanded);
      const textNode = btn.childNodes[0];
      if (textNode) {
        textNode.textContent = isExpanded ? 'View Less ' : 'View More ';
      }
    }
  };

  // ==================== GET ICON URL HELPER ====================
  function getIconUrl(tech) {
    if (tech.customUrl) return tech.customUrl;
    return `https://cdn.jsdelivr.net/npm/simple-icons/icons/${tech.icon}.svg`;
  }

  // ==================== TECH STACK MARQUEE ====================
  function renderMarquee() {
    const set1 = document.getElementById('marquee-set-1');
    const set2 = document.getElementById('marquee-set-2');
    if (!set1 || !set2) return;

    const html = CONFIG.techStack.filter(tech => tech.marquee).map(tech => `
      <div class="tech-icon-item">
        <img src="${getIconUrl(tech)}" alt="${tech.name}" loading="lazy" />
      </div>
    `).join('');

    set1.innerHTML = html;
    set2.innerHTML = html;
  }

  // ==================== FULL STACK TABLE ====================
  function renderFullStackTable() {
    const container = document.getElementById('full-stack-table');
    if (!container) return;

    let html = '';
    for (const [category, techs] of Object.entries(CONFIG.techStackCategories)) {
      html += `<div class="stack-category">
        <div class="stack-category-title">${category}</div>
        <div class="stack-items-grid">`;

      techs.forEach(name => {
        const tech = CONFIG.techStack.find(t => t.name === name);
        if (tech) {
          html += `<div class="stack-item">
            <img src="${getIconUrl(tech)}" alt="${tech.name}" />
            <span>${tech.name}</span>
          </div>`;
        }
      });

      html += `</div></div>`;
    }

    container.innerHTML = html;
  }

  window.toggleFullStack = function () {
    const table = document.getElementById('full-stack-table');
    const marquee = document.getElementById('marquee-container');
    const btn = document.getElementById('view-full-stack-btn');
    if (!table) return;

    const isVisible = table.classList.toggle('visible');
    if (marquee) marquee.style.display = isVisible ? 'none' : 'block';
    if (btn) {
      btn.classList.toggle('expanded', isVisible);
      const text = btn.childNodes[0];
      if (text) text.textContent = isVisible ? 'Hide Full Stack ' : 'View Full Stack ';
    }
  };

  // ==================== EXPERIENCE DYNAMIC RENDERING ====================
  function renderExperience() {
    const list = document.querySelector('.experience-list');
    if (!list) return;

    list.innerHTML = CONFIG.experience.map(exp => `
      <div class="exp-card">
        <div class="exp-card-header">
          <div style="display:flex;align-items:center;gap:0.5rem;">
            <span class="exp-card-title">${exp.company}</span>
          </div>
          <span class="exp-card-role">${exp.role}</span>
          <span class="exp-card-period" style="font-size:0.75rem;color:var(--text-tertiary);margin-left:auto;">${exp.period}</span>
        </div>
        <div class="exp-card-body" id="${exp.id}">
          <div class="exp-card-bullets">
            ${exp.bullets.map(bullet => `<p style="margin-bottom:0.5rem;display:flex;align-items:flex-start;gap:0.5rem;"><span>•</span><span>${bullet}</span></p>`).join('')}
          </div>
          <div class="fade-overlay"></div>
        </div>
        <button class="view-toggle-btn" onclick="toggleExpand('${exp.id}', this)">
          View More
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"></path></svg>
        </button>
      </div>
    `).join('');
  }

  // ==================== PROJECTS DYNAMIC RENDERING ====================
  let projectsExpanded = false;

  function initProjectGlow() {
    const grid = document.getElementById('projects-grid');
    if (!grid) return;

    // Cache the card NodeList so we don't re-query on every mousemove.
    let cards = grid.querySelectorAll('.project-card');

    grid.addEventListener('mousemove', (e) => {
      // Re-cache if the DOM changed (e.g., after toggleProjects re-renders).
      if (!cards.length) cards = grid.querySelectorAll('.project-card');
      cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
      });
    }, { passive: true });
  }

  function renderProjects() {
    const grid = document.getElementById('projects-grid');
    if (!grid) return;

    // Show 4 projects if not expanded, otherwise show all
    const visibleProjects = projectsExpanded ? CONFIG.projects : CONFIG.projects.slice(0, 4);

    grid.innerHTML = visibleProjects.map((proj, idx) => {
      const techHtml = proj.tech ? proj.tech.map(t => {
        return `<div class="project-tech-icon" title="${t}">
          <img src="https://cdn.jsdelivr.net/npm/simple-icons/icons/${t}.svg" alt="${t}" />
        </div>`;
      }).join('') : '';

      return `
        <div class="project-card fade-in-card" style="animation-delay: ${idx * 0.05}s">
          <div class="project-card-glow"></div>
          <div class="project-card-content">
            <div class="project-card-top">
              <span class="project-card-badge ${proj.badgeClass}">${proj.badge}</span>
              <a href="${proj.link}" target="_blank" class="project-card-github" aria-label="GitHub link">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>
                  <path d="M9 18c-4.51 2-5-2-7-2"></path>
                </svg>
              </a>
            </div>
            <h3 class="project-card-title">${proj.title}</h3>
            <p class="project-card-desc">${proj.desc}</p>
            <div class="project-card-footer">
              <div class="project-tech-list">
                ${techHtml}
              </div>
              <a href="${proj.link}" target="_blank" class="project-card-link">Explore Code →</a>
            </div>
          </div>
        </div>
      `;
    }).join('');

    initProjectGlow();
  }

  window.toggleProjects = function () {
    const btn = document.getElementById('projects-toggle-btn');
    if (!btn) return;

    projectsExpanded = !projectsExpanded;
    renderProjects();

    if (projectsExpanded) {
      btn.innerHTML = `View Less Projects <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m18 15-6-6-6 6"></path></svg>`;
    } else {
      btn.innerHTML = `View More Projects <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"></path></svg>`;
      const grid = document.getElementById('projects-grid');
      if (grid) grid.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };


  // ==================== INTERESTS GRID ====================
  function renderInterests() {
    const grid = document.getElementById('interests-grid');
    if (!grid) return;

    grid.innerHTML = CONFIG.interests.map(item => `
      <div class="interest-item">
        <img class="interest-emoji" src="${item.emoji}" alt="${item.label}" loading="lazy" />
        <span class="interest-label">${item.label}</span>
      </div>
    `).join('');
  }

  // ==================== QR CODE MODAL ====================
  window.toggleQRModal = function () {
    const overlay = document.getElementById('qr-modal-overlay');
    if (overlay) overlay.classList.toggle('visible');
  };

  function renderQRCode() {
    const container = document.getElementById('qr-code-container');
    if (!container) return;

    // Simple QR code using a public API image
    const img = document.createElement('img');
    img.src = 'https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https://github.com/GairikBaidya&color=000000&bgcolor=ffffff';
    img.alt = 'QR Code — GitHub Profile';
    img.width = 200;
    img.height = 200;
    img.style.borderRadius = '8px';
    container.appendChild(img);
  }

  // ==================== SCROLL ANIMATIONS ====================
  function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.fade-in-up').forEach(el => {
      observer.observe(el);
    });
  }

  // ==================== BACKGROUND CANVAS (subtle particles) ====================
  function initBackgroundCanvas() {
    const canvas = document.getElementById('bg-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let particles = [];
    let animId = null;
    let running = true;

    // Detect small screens — fewer particles to keep mobile smooth.
    const isSmallScreen = () => window.matchMedia('(max-width: 639px)').matches;

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    function createParticles() {
      particles = [];
      // Smaller screens get a sparser density (~2x less particles).
      const density = isSmallScreen() ? 30000 : 15000;
      const count = Math.floor((canvas.width * canvas.height) / density);
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 1.5 + 0.5,
          speedX: (Math.random() - 0.5) * 0.3,
          speedY: (Math.random() - 0.5) * 0.3,
          opacity: Math.random() * 0.5 + 0.1,
        });
      }
    }

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(150, 150, 150, ${p.opacity})`;
        ctx.fill();

        p.x += p.speedX;
        p.y += p.speedY;

        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
      });

      animId = requestAnimationFrame(draw);
    }

    function start() {
      if (!running) return;
      running = true;
      if (animId === null) animId = requestAnimationFrame(draw);
    }

    function stop() {
      running = false;
      if (animId !== null) {
        cancelAnimationFrame(animId);
        animId = null;
      }
      // Clear the canvas so we don't show stale frames while paused.
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }

    resize();
    createParticles();
    start();

    // Pause when the tab is hidden — major battery + CPU win.
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stop();
      else start();
    });

    // Debounced resize: avoid recreating particles on every pixel of drag.
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        resize();
        createParticles();
      }, 150);
    }, { passive: true });
  }

  // ==================== EVENT LISTENERS ====================
  function initEventListeners() {
    // Theme toggles
    const themeBtn = document.getElementById('theme-toggle');
    const dockTheme = document.getElementById('dock-theme');
    if (themeBtn) themeBtn.addEventListener('click', toggleTheme);
    if (dockTheme) dockTheme.addEventListener('click', toggleTheme);

    // Pomodoro
    const pomoStart = document.getElementById('pomo-start');
    const pomoReset = document.getElementById('pomo-reset');
    const pomoMode = document.getElementById('pomo-mode');
    if (pomoStart) pomoStart.addEventListener('click', () => Pomodoro.start());
    if (pomoReset) pomoReset.addEventListener('click', () => Pomodoro.reset());
    if (pomoMode) pomoMode.addEventListener('click', () => Pomodoro.toggleMode());

    // Lofi
    const lofiBtn = document.getElementById('lofi-btn');
    const dockLofi = document.getElementById('dock-lofi');
    if (lofiBtn) lofiBtn.addEventListener('click', toggleLofi);
    if (dockLofi) dockLofi.addEventListener('click', toggleLofi);

    // QR Modal
    const dockQR = document.getElementById('dock-qr');
    if (dockQR) dockQR.addEventListener('click', toggleQRModal);

    // Close QR on overlay click
    const qrOverlay = document.getElementById('qr-modal-overlay');
    if (qrOverlay) {
      qrOverlay.addEventListener('click', (e) => {
        if (e.target === qrOverlay) toggleQRModal();
      });
    }

    // Close QR on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const qr = document.getElementById('qr-modal-overlay');
        if (qr && qr.classList.contains('visible')) {
          toggleQRModal();
        }
      }
    });
  }

  // ==================== NEURAL LANDSCAPE VISUALIZATION ====================
  const NeuralLandscape = {
    canvas: null,
    ctx: null,
    points: [],
    maxPoints: 80,
    maxDistance: 120,
    mouseX: 0,
    mouseY: 0,
    isAuto: true,
    animationId: null,
    active: false,

    init() {
      this.canvas = document.getElementById('neural-canvas');
      if (!this.canvas) return;
      this.ctx = this.canvas.getContext('2d');

      window.addEventListener('resize', () => {
        if (this.active) this.resize();
      });

      this.canvas.addEventListener('mousemove', (e) => {
        this.mouseX = e.clientX;
        this.mouseY = e.clientY;
      });

      // Toggle auto rotation
      const autoBtn = document.getElementById('neural-auto-btn');
      if (autoBtn) {
        autoBtn.addEventListener('click', () => {
          this.isAuto = !this.isAuto;
          autoBtn.textContent = `Auto: ${this.isAuto ? 'ON' : 'OFF'}`;
          autoBtn.classList.toggle('active', this.isAuto);
        });
      }

      // Close button
      const closeBtn = document.getElementById('neural-close-btn');
      if (closeBtn) {
        closeBtn.addEventListener('click', () => this.hide());
      }

      // Show button
      const showBtn = document.getElementById('neural-btn');
      if (showBtn) {
        showBtn.addEventListener('click', () => this.show());
      }
    },

    resize() {
      this.canvas.width = window.innerWidth;
      this.canvas.height = window.innerHeight;
    },

    createPoints() {
      this.points = [];
      for (let i = 0; i < this.maxPoints; i++) {
        this.points.push({
          x: Math.random() * this.canvas.width,
          y: Math.random() * this.canvas.height,
          vx: (Math.random() - 0.5) * 1.5,
          vy: (Math.random() - 0.5) * 1.5,
          radius: Math.random() * 2 + 1
        });
      }
    },

    draw() {
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

      // Add vignette style overlay
      const grad = this.ctx.createRadialGradient(
        this.canvas.width / 2, this.canvas.height / 2, 0,
        this.canvas.width / 2, this.canvas.height / 2, this.canvas.width / 1.5
      );
      grad.addColorStop(0, 'rgba(0, 0, 0, 0.4)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0.95)');
      this.ctx.fillStyle = grad;
      this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

      // Update and draw points
      this.points.forEach(p => {
        if (this.isAuto) {
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < 0 || p.x > this.canvas.width) p.vx *= -1;
          if (p.y < 0 || p.y > this.canvas.height) p.vy *= -1;
        }

        // Draw node
        this.ctx.beginPath();
        this.ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        this.ctx.fillStyle = '#22c55e';
        this.ctx.shadowBlur = 8;
        this.ctx.shadowColor = '#22c55e';
        this.ctx.fill();
        this.ctx.shadowBlur = 0; // reset
      });

      // Draw connections
      for (let i = 0; i < this.points.length; i++) {
        const p1 = this.points[i];
        for (let j = i + 1; j < this.points.length; j++) {
          const p2 = this.points[j];
          const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);

          if (dist < this.maxDistance) {
            const alpha = (1 - dist / this.maxDistance) * 0.15;
            this.ctx.strokeStyle = `rgba(34, 197, 94, ${alpha})`;
            this.ctx.lineWidth = 1;
            this.ctx.beginPath();
            this.ctx.moveTo(p1.x, p1.y);
            this.ctx.lineTo(p2.x, p2.y);
            this.ctx.stroke();
          }
        }

        // Mouse connection
        if (this.mouseX !== 0 && this.mouseY !== 0) {
          const distToMouse = Math.hypot(p1.x - this.mouseX, p1.y - this.mouseY);
          if (distToMouse < 200) {
            const alpha = (1 - distToMouse / 200) * 0.35;
            this.ctx.strokeStyle = `rgba(34, 197, 94, ${alpha})`;
            this.ctx.lineWidth = 1.5;
            this.ctx.beginPath();
            this.ctx.moveTo(p1.x, p1.y);
            this.ctx.lineTo(this.mouseX, this.mouseY);
            this.ctx.stroke();

            // Attract points slightly to mouse
            if (!this.isAuto) {
              p1.x += (this.mouseX - p1.x) * 0.02;
              p1.y += (this.mouseY - p1.y) * 0.02;
            }
          }
        }
      }

      this.animationId = requestAnimationFrame(() => this.draw());
    },

    show() {
      this.active = true;
      const overlay = document.getElementById('neural-overlay');
      if (overlay) overlay.classList.add('active');
      document.body.style.overflow = 'hidden';
      this.resize();
      this.createPoints();
      this.draw();
    },

    hide() {
      this.active = false;
      const overlay = document.getElementById('neural-overlay');
      if (overlay) overlay.classList.remove('active');
      document.body.style.overflow = '';
      cancelAnimationFrame(this.animationId);
    }
  };

  // ==================== DOCK MAGNIFICATION (macOS Proximity Effect) ====================
  function initDockMagnification() {
    const dock = document.getElementById('floating-dock');
    const items = document.querySelectorAll('.dock-item');

    if (!dock) return;

    dock.addEventListener('mousemove', (e) => {
      const mouseX = e.clientX;
      const mouseY = e.clientY;
      
      // Toggle hovering class to disable laggy CSS size transitions
      dock.classList.add('hovering');

      items.forEach(item => {
        const rect = item.getBoundingClientRect();
        
        // Calculate center coordinates of the icon
        const itemCenterX = rect.left + rect.width / 2;
        const itemCenterY = rect.top + rect.height / 2;
        
        // Proximity calculation: 2D Distance from mouse to icon center
        const distance = Math.hypot(mouseX - itemCenterX, mouseY - itemCenterY);
        
        // Max distance effect threshold matching sidopolis.in (140px)
        const maxDistance = 140;
        let scale = 1;
        
        if (distance < maxDistance) {
          // Cosine interpolation for smooth size adjustments
          const ratio = distance / maxDistance;
          const cosVal = Math.cos(ratio * Math.PI / 2); // 1 to 0
          scale = 1 + cosVal * 0.5; // Scale ranges from 1.0 up to 1.5 (magnified to 60px)
        }
        
        const size = 40 * scale;
        item.style.width = `${size}px`;
        item.style.height = `${size}px`;
      });
    });

    dock.addEventListener('mouseleave', () => {
      // Remove hovering class to re-enable smooth transition back to original sizes
      dock.classList.remove('hovering');
      
      items.forEach(item => {
        item.style.width = '';
        item.style.height = '';
      });
    });
  }

  // ==================== TOAST NOTIFICATIONS ====================
  const Toast = {
    show(message, type = 'info', duration = 3000) {
      const container = document.getElementById('toast-container');
      if (!container) return;

      const toast = document.createElement('div');
      toast.className = `toast ${type}`;

      const iconMap = {
        success: '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>',
        error: '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>',
        info: '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>'
      };

      toast.innerHTML = `
        <span class="toast-icon">${iconMap[type] || iconMap.info}</span>
        <span class="toast-message">${message}</span>
      `;

      container.appendChild(toast);

      // Auto-dismiss after `duration` ms.
      setTimeout(() => {
        toast.classList.add('removing');
        toast.addEventListener('animationend', () => toast.remove(), { once: true });
      }, duration);
    }
  };

  // ==================== READING PROGRESS BAR ====================
  function initReadingProgress() {
    const bar = document.getElementById('reading-progress');
    if (!bar) return;

    let ticking = false;

    function update() {
      const doc = document.documentElement;
      const scrollTop = window.scrollY || doc.scrollTop;
      const scrollHeight = doc.scrollHeight - doc.clientHeight;
      const pct = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
      bar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
      ticking = false;
    }

    function onScroll() {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
  }

  // ==================== COPY EMAIL ====================
  function initCopyEmail() {
    const btn = document.getElementById('cta-copy-email');
    if (!btn) return;

    const email = 'gairikbaidya@gmail.com';
    const textSpan = document.getElementById('cta-copy-email-text');
    const originalText = textSpan ? textSpan.textContent : 'Copy Email';

    btn.addEventListener('click', async () => {
      try {
        // Modern API (works on HTTPS / localhost).
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(email);
        } else {
          // Fallback for older browsers / non-secure contexts.
          const ta = document.createElement('textarea');
          ta.value = email;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          ta.remove();
        }

        btn.classList.add('copied');
        if (textSpan) textSpan.textContent = 'Copied!';
        Toast.show(`Email copied — ${email}`, 'success');

        setTimeout(() => {
          btn.classList.remove('copied');
          if (textSpan) textSpan.textContent = originalText;
        }, 2000);
      } catch (err) {
        Toast.show('Could not copy. Please copy manually: ' + email, 'error', 4500);
      }
    });
  }

  // ==================== SMOOTH SCROLL TO SECTIONS ====================
  function smoothScrollTo(targetId) {
    const el = document.getElementById(targetId);
    if (!el) return;
    // Offset for the floating dock + a little breathing room.
    const offset = 80;
    const top = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  }

  // ==================== COMMAND PALETTE (⌘K) ====================
  const CommandPalette = {
    overlay: null,
    input: null,
    results: null,
    items: [],
    activeIndex: 0,
    isOpen: false,

    actions: [
      // Navigate
      { id: 'go-experience',   group: 'Navigate', label: 'Go to Experience',   shortcut: 'G E', icon: 'briefcase', run: () => smoothScrollTo('experience') },
      { id: 'go-projects',     group: 'Navigate', label: 'Go to Projects',     shortcut: 'G P', icon: 'code',      run: () => smoothScrollTo('projects') },
      { id: 'go-education',    group: 'Navigate', label: 'Go to Education',    shortcut: 'G D', icon: 'graduation',run: () => smoothScrollTo('education') },
      { id: 'go-stack',        group: 'Navigate', label: 'Go to Tech Stack',   shortcut: 'G T', icon: 'layers',    run: () => smoothScrollTo('stack') },
      { id: 'go-contact',      group: 'Navigate', label: 'Go to Connect',      shortcut: 'G C', icon: 'mail',      run: () => smoothScrollTo('contact') },

      // Actions
      { id: 'act-resume',      group: 'Actions',  label: 'Download Resume',    shortcut: 'D R', icon: 'download',  run: () => { const a = document.createElement('a'); a.href = 'assets/docs/Gairik_Baidya_Resume.pdf'; a.download = 'Gairik_Baidya_Resume.pdf'; document.body.appendChild(a); a.click(); a.remove(); Toast.show('Resume download started', 'success'); } },
      { id: 'act-copy',        group: 'Actions',  label: 'Copy Email Address', shortcut: 'C E', icon: 'copy',      run: () => document.getElementById('cta-copy-email')?.click() },
      { id: 'act-theme',       group: 'Actions',  label: 'Toggle Theme',       shortcut: 'T',   icon: 'theme',     run: () => toggleTheme() },
      { id: 'act-lofi',        group: 'Actions',  label: 'Play / Pause Lofi',  shortcut: 'L',   icon: 'music',     run: () => toggleLofi() },
      { id: 'act-qr',          group: 'Actions',  label: 'Show QR Code',       shortcut: 'Q',   icon: 'qr',        run: () => toggleQRModal() },
      { id: 'act-neural',      group: 'Actions',  label: 'Open Neural Landscape', shortcut: 'N', icon: 'neural',  run: () => { const btn = document.getElementById('neural-btn'); if (btn) btn.click(); } },

      // External
      { id: 'ext-github',      group: 'External', label: 'Open GitHub Profile', shortcut: '',   icon: 'github',    run: () => window.open('https://github.com/GairikBaidya', '_blank') },
      { id: 'ext-linkedin',    group: 'External', label: 'Open LinkedIn',       shortcut: '',   icon: 'linkedin',  run: () => window.open('https://www.linkedin.com/in/gairikbaidya/', '_blank') },
      { id: 'ext-twitter',     group: 'External', label: 'Open X / Twitter',    shortcut: '',   icon: 'twitter',   run: () => window.open('https://x.com/gairikbaidya2', '_blank') },
      { id: 'ext-email',       group: 'External', label: 'Send Email',          shortcut: '',   icon: 'mail',      run: () => window.location.href = 'mailto:gairikbaidya@gmail.com' }
    ],

    iconSVG: {
      briefcase: '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>',
      code:       '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>',
      graduation: '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c3 3 10 3 12 0v-5"></path></svg>',
      layers:     '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>',
      mail:       '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>',
      download:   '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>',
      copy:       '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>',
      theme:      '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>',
      music:      '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="18" cy="16" r="3"></circle></svg>',
      qr:         '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="5" height="5" x="3" y="3" rx="1"></rect><rect width="5" height="5" x="16" y="3" rx="1"></rect><rect width="5" height="5" x="3" y="16" rx="1"></rect><path d="M21 16h-3a2 2 0 0 0-2 2v3"></path></svg>',
      neural:     '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"></circle><circle cx="5" cy="5" r="2"></circle><circle cx="19" cy="5" r="2"></circle><circle cx="5" cy="19" r="2"></circle><circle cx="19" cy="19" r="2"></circle><path d="M7 7l3 3M17 7l-3 3M7 17l3-3M17 17l-3-3"></path></svg>',
      github:     '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>',
      linkedin:   '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect width="4" height="12" x="2" y="9"></rect><circle cx="4" cy="4" r="2"></circle></svg>',
      twitter:    '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4l11.733 16h4.267l-11.733 -16h-4.267z"></path><path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772"></path></svg>'
    },

    init() {
      this.overlay = document.getElementById('command-palette');
      this.input = document.getElementById('command-input');
      this.results = document.getElementById('command-results');
      if (!this.overlay || !this.input || !this.results) return;

      // Open triggers
      const openTriggers = [
        document.getElementById('cta-command-palette'),
        document.getElementById('dock-qr') // we won't override QR; using cta only
      ].filter(Boolean);

      openTriggers.forEach(el => {
        if (el.id === 'cta-command-palette') {
          el.addEventListener('click', () => this.open());
        }
      });

      // Keyboard shortcut: Cmd+K / Ctrl+K
      document.addEventListener('keydown', (e) => {
        const isMac = navigator.platform.toUpperCase().includes('MAC');
        const cmdOrCtrl = isMac ? e.metaKey : e.ctrlKey;
        if (cmdOrCtrl && e.key.toLowerCase() === 'k') {
          e.preventDefault();
          this.toggle();
        }
        // Slash to open (only when not typing in another input)
        if (e.key === '/' && !this.isOpen && !['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) {
          e.preventDefault();
          this.open();
        }
      });

      // Input handling
      this.input.addEventListener('input', () => this.render());
      this.input.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          this.move(1);
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          this.move(-1);
        } else if (e.key === 'Enter') {
          e.preventDefault();
          this.execute(this.items[this.activeIndex]?.id);
        } else if (e.key === 'Escape') {
          this.close();
        }
      });

      // Backdrop click closes
      this.overlay.addEventListener('click', (e) => {
        if (e.target.dataset.commandClose !== undefined) this.close();
      });
    },

    toggle() {
      this.isOpen ? this.close() : this.open();
    },

    open() {
      if (!this.overlay) return;
      this.overlay.hidden = false;
      this.isOpen = true;
      this.input.value = '';
      this.activeIndex = 0;
      this.render();
      // Focus after the modal is visible.
      requestAnimationFrame(() => this.input.focus());
    },

    close() {
      if (!this.overlay) return;
      this.overlay.hidden = true;
      this.isOpen = false;
    },

    // Simple substring / word-prefix match, scored.
    match(query, text) {
      if (!query) return { score: 1, indices: [] };
      const q = query.toLowerCase();
      const t = text.toLowerCase();
      if (t.startsWith(q)) return { score: 3, indices: [0, q.length] };
      const idx = t.indexOf(q);
      if (idx >= 0) return { score: 2, indices: [idx, idx + q.length] };
      // Word-prefix match
      const words = t.split(/\s+/);
      let acc = 0;
      for (const w of words) {
        acc = t.indexOf(w, acc);
        if (w.startsWith(q)) return { score: 1.5, indices: [acc, acc + q.length] };
      }
      return { score: 0, indices: [] };
    },

    render() {
      const query = this.input.value.trim();
      const matched = this.actions
        .map(a => {
          const labelMatch = this.match(query, a.label);
          const groupMatch = this.match(query, a.group);
          const bestScore = Math.max(labelMatch.score, groupMatch.score);
          return { ...a, score: bestScore, labelIndices: labelMatch.indices, groupIndices: groupMatch.indices };
        })
        .filter(a => a.score > 0);

      // Sort by score descending
      matched.sort((a, b) => b.score - a.score);

      if (matched.length === 0) {
        this.results.innerHTML = '<div class="command-empty">No results for "' + query + '"</div>';
        this.items = [];
        return;
      }

      // Group by category while preserving score order
      const groups = {};
      matched.forEach(a => {
        if (!groups[a.group]) groups[a.group] = [];
        groups[a.group].push(a);
      });

      let html = '';
      let flatIndex = 0;
      this.items = [];
      for (const [groupName, groupItems] of Object.entries(groups)) {
        html += `<div class="command-group-label">${groupName}</div>`;
        groupItems.forEach(a => {
          const labelHtml = this.highlight(a.label, a.labelIndices);
          html += `
            <div class="command-item ${flatIndex === 0 ? 'active' : ''}" data-id="${a.id}" data-index="${flatIndex}" role="option" tabindex="0">
              <span class="command-item-icon">${this.iconSVG[a.icon] || ''}</span>
              <span class="command-item-text">${labelHtml}</span>
              ${a.shortcut ? `<span class="command-item-kbd">${a.shortcut}</span>` : ''}
            </div>
          `;
          this.items.push(a);
          flatIndex++;
        });
      }

      this.results.innerHTML = html;
      this.activeIndex = 0;

      // Wire up click + hover handlers
      this.results.querySelectorAll('.command-item').forEach(el => {
        el.addEventListener('click', () => this.execute(el.dataset.id));
        el.addEventListener('mouseenter', () => {
          const idx = parseInt(el.dataset.index, 10);
          if (!isNaN(idx)) {
            this.activeIndex = idx;
            this.updateActive();
          }
        });
      });
    },

    highlight(text, indices) {
      if (!indices || indices.length !== 2) return this.escape(text);
      const [start, end] = indices;
      return this.escape(text.slice(0, start)) + '<mark>' + this.escape(text.slice(start, end)) + '</mark>' + this.escape(text.slice(end));
    },

    escape(s) {
      return s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
    },

    move(delta) {
      if (!this.items.length) return;
      this.activeIndex = (this.activeIndex + delta + this.items.length) % this.items.length;
      this.updateActive();
      // Scroll into view
      const active = this.results.querySelector('.command-item.active');
      if (active) active.scrollIntoView({ block: 'nearest' });
    },

    updateActive() {
      this.results.querySelectorAll('.command-item').forEach((el, i) => {
        el.classList.toggle('active', i === this.activeIndex);
      });
    },

    execute(id) {
      const action = this.actions.find(a => a.id === id);
      if (!action) return;
      this.close();
      // Defer to next frame so the close animation can start cleanly.
      requestAnimationFrame(() => action.run());
    }
  };

  // ==================== INITIALIZATION ====================
  function init() {
    initTheme();
    initBackgroundCanvas();
    initReadingProgress();
    initCopyEmail();
    CommandPalette.init();
    renderExperience();
    renderProjects();
    renderMarquee();
    renderFullStackTable();
    renderInterests();
    renderQRCode();
    initAura();
    initEventListeners();
    NeuralLandscape.init();
    Pomodoro.display();
    initDockMagnification();

    // Start clock
    updateClock();
    setInterval(updateClock, 1000);

    // Run terminal
    runTerminal();
  }

  // Wait for DOM
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
