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
      '> loading modules: [cloud, ml, fullstack]',
      '> connecting to github.com/GairikBaidya...',
      '> fetching 23 repositories...',
      '> compiling portfolio assets...',
      '> setting up neural pathways...',
      '> calibrating gesture recognition...',
      '> deploying sentiment analysis pipeline...',
      '> loading AWS event-driven architecture...',
      '> rendering interface...',
      '> system ready.',
      '',
      '> welcome to gairik\'s corner of the internet.',
    ],
    techStack: [
      // Cloud & Infrastructure
      { name: 'AWS', icon: 'amazonaws', marquee: true },
      { name: 'EC2', icon: 'amazonec2' },
      { name: 'VPC', icon: 'amazonaws' },
      { name: 'S3', icon: 'amazons3' },
      { name: 'Lambda', icon: 'awslambda' },
      { name: 'API Gateway', icon: 'amazonaws' },
      { name: 'SNS', icon: 'amazonaws' },
      { name: 'CloudWatch', icon: 'amazoncloudwatch' },
      { name: 'IAM', icon: 'amazonaws' },
      { name: 'Route 53', icon: 'amazonaws' },
      { name: 'Subnet Design', icon: 'amazonaws' },

      // Networking & Security
      { name: 'Network Segmentation', icon: 'wireshark' },
      { name: 'DNS Configuration', icon: 'cloudflare' },
      { name: 'VPN Tunneling', icon: 'openvpn' },
      { name: 'Route Tables', icon: 'cisco' },
      { name: 'Pre-Signed URLs', icon: 'amazonaws' },
      { name: 'CORS', icon: 'html5' },

      // Operating Systems
      { name: 'Amazon Linux', icon: 'linux' },
      { name: 'Windows 10', icon: 'windows' },
      { name: 'Windows 11', icon: 'windows' },
      { name: 'VM Provisioning', icon: 'virtualbox' },

      // Languages
      { name: 'JavaScript (ES6+)', icon: 'javascript', marquee: true },
      { name: 'Python', icon: 'python', marquee: true },
      { name: 'HTML5', icon: 'html5' },
      { name: 'CSS3', icon: 'css3' },
      { name: 'SQL', icon: 'mysql' },

      // Frontend
      { name: 'React.js', icon: 'react', marquee: true },
      { name: 'Next.js (SSR/SSG)', icon: 'nextdotjs', marquee: true },
      { name: 'Tailwind CSS', icon: 'tailwindcss', marquee: true },
      { name: 'Responsive Design', icon: 'webflow' },
      { name: 'Cross-Browser Compatibility', icon: 'googlechrome' },

      // Backend & APIs
      { name: 'Node.js', icon: 'nodedotjs', marquee: true },
      { name: 'Express.js', icon: 'express', marquee: true },
      { name: 'RESTful API Design', icon: 'postman' },
      { name: 'Event-Driven & Serverless', icon: 'awslambda' },

      // Databases
      { name: 'MySQL', icon: 'mysql', marquee: true },
      { name: 'MongoDB', icon: 'mongodb', marquee: true },
      { name: 'Supabase', icon: 'supabase', marquee: true },

      // AI / ML
      { name: 'LLM API Integration', icon: 'openai', marquee: true },
      { name: 'Multimodal ML Pipelines', icon: 'tensorflow', marquee: true },

      // Tools & DevOps
      { name: 'Git', icon: 'git', marquee: true },
      { name: 'GitHub', icon: 'github', marquee: true },
      { name: 'Linux', icon: 'linux', marquee: true },
      { name: 'Figma', icon: 'figma', marquee: true },
      { name: 'N8N', icon: 'n8n', marquee: true },
      { name: 'Claude Code', icon: 'anthropic', marquee: true },
      { name: 'Vercel', icon: 'vercel', marquee: true },
      { name: 'CI/CD Basics', icon: 'githubactions', marquee: true }
    ],
    techStackCategories: {
      'Cloud & Infrastructure': ['AWS', 'EC2', 'VPC', 'S3', 'Lambda', 'API Gateway', 'SNS', 'CloudWatch', 'IAM', 'Route 53', 'Subnet Design'],
      'Networking & Security': ['Network Segmentation', 'DNS Configuration', 'VPN Tunneling', 'Route Tables', 'Pre-Signed URLs', 'CORS'],
      'Operating Systems': ['Amazon Linux', 'Windows 10', 'Windows 11', 'VM Provisioning'],
      'Languages': ['JavaScript (ES6+)', 'Python', 'HTML5', 'CSS3', 'SQL'],
      'Frontend': ['React.js', 'Next.js (SSR/SSG)', 'Tailwind CSS', 'Responsive Design', 'Cross-Browser Compatibility'],
      'Backend & APIs': ['Node.js', 'Express.js', 'RESTful API Design', 'Event-Driven & Serverless'],
      'Databases': ['MySQL', 'MongoDB', 'Supabase'],
      'AI / ML': ['LLM API Integration', 'Multimodal ML Pipelines'],
      'Tools & DevOps': ['Git', 'GitHub', 'Linux', 'Figma', 'N8N', 'Claude Code', 'Vercel', 'CI/CD Basics']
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
        period: 'May 2026 - Present',
        bullets: [
          'Set up AWS VPC infrastructure with public and private subnets, created EC2 instances on Amazon Linux and Windows, and hosted a website using Route 53 DNS with a custom domain.',
          'Built a serverless pipeline using S3, Lambda, and API Gateway that automatically processes uploaded files and sends email notifications through SNS.',
          'Connected Lambda to a MySQL database to store data automatically, and used CloudWatch and IAM to keep the system monitored and secure.'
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
        title: 'AWS Serverless CSV Pipeline',
        badge: 'Cloud',
        badgeClass: 'badge-cloud',
        desc: 'Serverless data pipeline on AWS that automatically processes CSV files using S3, Lambda, and API Gateway, storing data in MySQL. Features IAM security, CloudWatch monitoring, and SNS notifications.',
        tech: ['amazonwebservices', 'awslambda', 'amazons3', 'mysql', 'python'],
        link: 'https://github.com/GairikBaidya/AWS-Event-Driven-Data-Ingestion-Pipeline'
      },
      {
        title: 'Real-Time Hand Gesture Web App',
        badge: 'AI/ML',
        badgeClass: 'badge-ai',
        desc: 'In-browser real-time hand gesture recognition web app with live visual feedback. Utilizes computer vision and deep learning keypoint tracking without requiring model training.',
        tech: ['react', 'typescript', 'vite', 'tailwindcss', 'googlechrome'],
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
        title: 'CollabCode',
        badge: 'Web IDE',
        badgeClass: 'badge-web',
        desc: 'Real-time collaborative web IDE with live code execution, multi-user cursors, and custom workspaces. Powered by WebSockets and Redis cache.',
        tech: ['react', 'nodedotjs', 'socketdotio', 'redis', 'express'],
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
        document.title = `${CONFIG.name} | Software & Cloud Engineer`;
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

    const specialSlugs = {
      'AWS': 'amazonwebservices',
      'EC2': 'amazonec2',
      'VPC': 'amazonwebservices',
      'S3': 'amazons3',
      'Lambda': 'awslambda',
      'API Gateway': 'amazonwebservices',
      'SNS': 'amazonwebservices',
      'CloudWatch': 'amazoncloudwatch',
      'IAM': 'amazonwebservices',
      'Route 53': 'amazonwebservices',
      'Subnet Design': 'amazonwebservices',
      'Pre-Signed URLs': 'amazonwebservices',
      'Amazon Linux': 'linux',
      'Windows 10': 'windows',
      'Windows 11': 'windows',
      'VM Provisioning': 'virtualbox',
      'JavaScript (ES6+)': 'javascript',
      'Python': 'python',
      'HTML5': 'html5',
      'CSS3': 'css3',
      'SQL': 'mysql',
      'React.js': 'react',
      'Next.js (SSR/SSG)': 'nextdotjs',
      'Tailwind CSS': 'tailwindcss',
      'Responsive Design': 'webflow',
      'Cross-Browser Compatibility': 'googlechrome',
      'Node.js': 'nodedotjs',
      'Express.js': 'express',
      'RESTful API Design': 'postman',
      'Event-Driven & Serverless': 'awslambda',
      'MySQL': 'mysql',
      'MongoDB': 'mongodb',
      'Supabase': 'supabase',
      'LLM API Integration': 'openai',
      'Multimodal ML Pipelines': 'tensorflow',
      'Git': 'git',
      'GitHub': 'github',
      'Linux': 'linux',
      'Figma': 'figma',
      'N8N': 'n8n',
      'Claude Code': 'anthropic',
      'Vercel': 'vercel',
      'CI/CD Basics': 'githubactions'
    };

    const slug = specialSlugs[tech.name] || tech.icon;
    return `https://cdn.jsdelivr.net/npm/simple-icons/icons/${slug}.svg`;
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

    grid.addEventListener('mousemove', (e) => {
      const cards = grid.querySelectorAll('.project-card');
      cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
      });
    });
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
    let animId;

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    function createParticles() {
      particles = [];
      const count = Math.floor((canvas.width * canvas.height) / 15000);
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

    resize();
    createParticles();
    draw();

    window.addEventListener('resize', () => {
      resize();
      createParticles();
    });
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

  // ==================== INITIALIZATION ====================
  function init() {
    initTheme();
    initBackgroundCanvas();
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
