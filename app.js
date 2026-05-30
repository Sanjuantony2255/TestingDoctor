document.addEventListener('DOMContentLoaded', () => {
  // Theme Manager
  const themeToggle = document.getElementById('theme-toggle');
  const body = document.body;

  const currentTheme = localStorage.getItem('theme') || 
                       (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  
  if (currentTheme === 'dark') {
    body.setAttribute('data-theme', 'dark');
  } else {
    body.setAttribute('data-theme', 'light');
  }

  themeToggle.addEventListener('click', () => {
    const isDark = body.getAttribute('data-theme') === 'dark';
    const newTheme = isDark ? 'light' : 'dark';
    body.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  });

  // Mobile Navigation Drawer Toggle
  const sidebar = document.getElementById('sidebar');
  const menuBtn = document.getElementById('menu-btn');
  
  if (menuBtn) {
    menuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      sidebar.classList.toggle('open');
    });
  }

  document.addEventListener('click', (e) => {
    if (window.innerWidth <= 1024 && !sidebar.contains(e.target) && !menuBtn.contains(e.target)) {
      sidebar.classList.remove('open');
    }
  });

  // Scrollspy & Smooth Sidebar Navigation
  const sections = document.querySelectorAll('.doc-section');
  const navItems = document.querySelectorAll('.nav-item');

  const highlightNav = () => {
    let currentId = '';
    const scrollPosition = window.scrollY + 100;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        currentId = section.getAttribute('id');
      }
    });

    if (!currentId && sections.length > 0) {
      currentId = sections[0].getAttribute('id');
    }

    navItems.forEach(item => {
      item.classList.remove('active');
      if (item.getAttribute('data-target') === currentId) {
        item.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', highlightNav);
  highlightNav();

  navItems.forEach(item => {
    item.addEventListener('click', () => {
      const targetId = item.getAttribute('data-target');
      const targetSection = document.getElementById(targetId);
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth' });
        if (window.innerWidth <= 1024) {
          sidebar.classList.remove('open');
        }
      }
    });
  });

  // Scroll Progress Indicator
  const progressBar = document.getElementById('progress-bar');
  window.addEventListener('scroll', () => {
    const windowScroll = document.documentElement.scrollTop || document.body.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = height > 0 ? (windowScroll / height) * 100 : 0;
    if (progressBar) {
      progressBar.style.width = scrolled + '%';
    }
  });

  // Scroll Reveal Observer
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {
    threshold: 0.05,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // Analogy Tab Switcher Logic
  const analogyCards = document.querySelectorAll('.analogy-card');
  analogyCards.forEach(card => {
    const tabs = card.querySelectorAll('.analogy-tab-btn');
    const contents = card.querySelectorAll('.analogy-content');

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const targetType = tab.getAttribute('data-tab');
        
        tabs.forEach(t => t.classList.remove('active'));
        contents.forEach(c => c.classList.remove('active'));

        tab.classList.add('active');
        card.querySelector(`.analogy-content[data-content="${targetType}"]`).classList.add('active');
      });
    });
  });

  // Expandable Accordions
  const accordions = document.querySelectorAll('.accordion');
  
  accordions.forEach(accordion => {
    const header = accordion.querySelector('.accordion-header');
    header.addEventListener('click', () => {
      const isOpen = accordion.classList.contains('open');
      
      const parentSection = accordion.closest('.doc-section');
      if (parentSection) {
        parentSection.querySelectorAll('.accordion').forEach(acc => {
          if (acc !== accordion) acc.classList.remove('open');
        });
      }

      accordion.classList.toggle('open', !isOpen);
    });
  });

  // Code Copy Utility
  const copyButtons = document.querySelectorAll('.copy-btn');
  copyButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const container = btn.closest('.code-container');
      const code = container.querySelector('code').innerText;
      
      navigator.clipboard.writeText(code).then(() => {
        const textSpan = btn.querySelector('.copy-text');
        const originalText = textSpan.innerText;
        textSpan.innerText = 'Copied!';
        btn.style.borderColor = 'var(--success)';
        btn.style.color = 'var(--success)';
        
        setTimeout(() => {
          textSpan.innerText = originalText;
          btn.style.borderColor = '';
          btn.style.color = '';
        }, 2000);
      });
    });
  });

  // 8th-Grade Defect Life Cycle data
  const defectStates = {
    new: {
      name: 'NEW (Found!)',
      owner: 'Tester (The Bug Finder)',
      desc: '👦 Analogy: You find a broken Lego brick in your set and highlight it. The bug is found, written down, and logged in the system.',
      next: ['assigned', 'rejected', 'deferred'],
      themeClass: 'warning'
    },
    assigned: {
      name: 'ASSIGNED (Handed Over)',
      owner: 'Lead / Project Boss',
      desc: '👦 Analogy: Your teacher hands the broken Lego brick to a builder student and says: "Can you fix this?".',
      next: ['open'],
      themeClass: 'info'
    },
    open: {
      name: 'OPEN (Looking at it)',
      owner: 'Developer (The Builder)',
      desc: '👦 Analogy: The builder opens their toolbox and reads the instructions to see why the brick broke and how to repair it.',
      next: ['fixed', 'rejected', 'deferred'],
      themeClass: 'primary'
    },
    fixed: {
      name: 'FIXED (Repaired)',
      owner: 'Developer (The Builder)',
      desc: '👦 Analogy: The builder repairs the brick, glues the parts together, and hands it back to the tester.',
      next: ['retest'],
      themeClass: 'success'
    },
    retest: {
      name: 'RETEST (Double Checking)',
      owner: 'Tester (The Bug Finder)',
      desc: '👦 Analogy: You inspect the glued brick, press on it, and test if it holds up under pressure.',
      next: ['verified', 'reopened'],
      themeClass: 'purple'
    },
    verified: {
      name: 'VERIFIED (It Works!)',
      owner: 'Tester (The Bug Finder)',
      desc: '👦 Analogy: You confirm the brick is fully solid and fits perfectly back in the Lego castle.',
      next: ['closed'],
      themeClass: 'success'
    },
    closed: {
      name: 'CLOSED (Case Finished)',
      owner: 'Project Manager / QA Lead',
      desc: '👦 Analogy: The brick is returned to the set, the castle is complete, and we throw away the repair checklist.',
      next: ['reopened'],
      themeClass: 'success'
    },
    reopened: {
      name: 'REOPENED (Broke Again!)',
      owner: 'Tester (The Bug Finder)',
      desc: '👦 Analogy: Oh no! You put the Lego castle together, but the brick snaps again in the exact same spot. Send it back to the builder!',
      next: ['assigned'],
      themeClass: 'danger'
    },
    rejected: {
      name: 'REJECTED (Not a Bug)',
      owner: 'Developer (The Builder)',
      desc: '👦 Analogy: The builder looks at the brick and says: "This isn\'t broken, it is designed to look like this! Look at the plan!"',
      next: ['closed'],
      themeClass: 'danger'
    },
    deferred: {
      name: 'DEFERRED (Wait till later)',
      owner: 'Product Manager / Client',
      desc: '👦 Analogy: The boss says: "We don\'t need this brick for this castle. We can fix it next month when we build the next tower."',
      next: ['assigned'],
      themeClass: 'warning'
    }
  };

  const stateNodes = document.querySelectorAll('.state-node');
  const detailsTitle = document.getElementById('state-details-title');
  const detailsOwner = document.getElementById('state-details-owner');
  const detailsDesc = document.getElementById('state-details-desc');
  const transitionsContainer = document.getElementById('state-transitions');

  const updateStateDisplay = (stateKey) => {
    stateNodes.forEach(node => {
      node.classList.remove('active');
      if (node.getAttribute('data-state') === stateKey) {
        node.classList.add('active');
      }
    });

    const stateData = defectStates[stateKey];
    detailsTitle.innerText = stateData.name;
    detailsOwner.innerText = stateData.owner;
    detailsDesc.innerText = stateData.desc;
    
    transitionsContainer.innerHTML = '';
    
    if (stateData.next.length > 0) {
      stateData.next.forEach(nextKey => {
        const nextData = defectStates[nextKey];
        const badge = document.createElement('div');
        badge.className = `transition-badge ${nextData.themeClass}`;
        badge.innerText = `➔ Go to ${nextData.name.split(' ')[0]}`;
        badge.addEventListener('click', () => updateStateDisplay(nextKey));
        transitionsContainer.appendChild(badge);
      });
    } else {
      transitionsContainer.innerHTML = '<span class="text-muted">No further transitions (Final State)</span>';
    }
  };

  stateNodes.forEach(node => {
    node.addEventListener('click', () => {
      const stateKey = node.getAttribute('data-state');
      updateStateDisplay(stateKey);
    });
  });

  // Initialize lifecycle view
  if (stateNodes.length > 0) {
    updateStateDisplay('new');
  }

  // Interactive Severity vs Priority Matrix (8th-Grade Explanations)
  const matrixScenarios = {
    hh: {
      title: 'High Severity + High Priority (The House Fire)',
      desc: '👦 Analogy: Your house is on fire! The danger is super high (Severity) and you must call the firefighters right now (Priority).',
      examples: [
        'The game crashes completely when you click "Start".',
        'Users cannot log in to their accounts at all.',
        'Payment details are showing up on google search.'
      ],
      determined: 'Severity by Tester (High), Priority by Product Manager (High)'
    },
    hl: {
      title: 'High Severity + Low Priority (The Lost Island)',
      desc: '👦 Analogy: An active volcano is erupting (High Danger/Severity), but it is on an empty, uninhabited island in the middle of the ocean (Low Priority/Urgency).',
      examples: [
        'The game crashes, but only if you select a language nobody uses (like ancient Latin) on an old computer.',
        'A memory leak that crashes the app, but only after keeping the window open for 100 hours straight.',
        'App fails on old Windows 95 operating systems.'
      ],
      determined: 'Severity by Tester (High), Priority by Product Manager (Low - no real users impacted)'
    },
    lh: {
      title: 'Low Severity + High Priority (The Papercut / Logo typo)',
      desc: '👦 Analogy: You have a papercut on your finger right before your guitar exam. It doesn\'t hurt much (Low Severity), but you need a band-aid immediately (High Priority) to play.',
      examples: [
        'The spelling of the game on the main logo is wrong (e.g. "Minecratf" instead of "Minecraft").',
        'The primary "Register" button says "Ragister". It works, but looks highly unprofessional.',
        'Social media buttons on the home screen redirect to dead web pages.'
      ],
      determined: 'Severity by Tester (Low - nothing crashes), Priority by Product Manager (High - looks bad to customers)'
    },
    ll: {
      title: 'Low Severity + Low Priority (The Missing Speck of Dust)',
      desc: '👦 Analogy: There is a tiny speck of dust on your bookshelf. It does no harm (Low Severity) and you can clean it whenever you feel like it next month (Low Priority).',
      examples: [
        'Inconsistent margins or gaps (off by 2px) on the secondary profile page.',
        'Hover tooltip color is slightly darker gray than specified.',
        'A small bullet point font size is slightly larger on the FAQ page.'
      ],
      determined: 'Severity by Tester (Low), Priority by Product Manager (Low)'
    }
  };

  const matrixCells = document.querySelectorAll('.matrix-cell');
  const matrixTitle = document.getElementById('matrix-title');
  const matrixDesc = document.getElementById('matrix-desc');
  const matrixDetermined = document.getElementById('matrix-determined');
  const matrixExamples = document.getElementById('matrix-examples');

  const updateMatrixDisplay = (cellKey) => {
    matrixCells.forEach(cell => {
      cell.classList.remove('active');
      if (cell.getAttribute('data-cell') === cellKey) {
        cell.classList.add('active');
      }
    });

    const scenario = matrixScenarios[cellKey];
    matrixTitle.innerText = scenario.title;
    matrixDesc.innerText = scenario.desc;
    matrixDetermined.innerText = scenario.determined;
    
    matrixExamples.innerHTML = '';
    scenario.examples.forEach(ex => {
      const li = document.createElement('li');
      li.innerText = ex;
      li.style.marginBottom = '0.5rem';
      matrixExamples.appendChild(li);
    });
  };

  matrixCells.forEach(cell => {
    cell.addEventListener('click', () => {
      const cellKey = cell.getAttribute('data-cell');
      updateMatrixDisplay(cellKey);
    });
  });

  // Initialize matrix
  if (matrixCells.length > 0) {
    updateMatrixDisplay('hh');
  }

  // Interactive Database SQL Simulator
  const dbData = {
    users: [
      { id: 1, name: 'Alice Smith', email: 'alice@example.com', role: 'Admin', status: 'Active' },
      { id: 2, name: 'Bob Johnson', email: 'bob@example.com', role: 'Tester', status: 'Active' },
      { id: 3, name: 'Charlie Brown', email: 'charlie@example.com', role: 'Developer', status: 'Inactive' },
      { id: 4, name: 'Diana Prince', email: 'diana@example.com', role: 'Tester', status: 'Active' }
    ]
  };

  const sqlQueries = {
    select_all: {
      query: "SELECT * FROM users;",
      execute: () => dbData.users
    },
    select_filter: {
      query: "SELECT id, name, role FROM users WHERE role = 'Tester';",
      execute: () => dbData.users.filter(u => u.role === 'Tester').map(u => ({ id: u.id, name: u.name, role: u.role }))
    },
    insert_user: {
      query: "INSERT INTO users (name, email, role, status) VALUES ('Ethan Hunt', 'ethan@example.com', 'QA Lead', 'Active');",
      execute: () => {
        const nextId = dbData.users.length > 0 ? Math.max(...dbData.users.map(u => u.id)) + 1 : 1;
        if (!dbData.users.some(u => u.name === 'Ethan Hunt')) {
          dbData.users.push({ id: nextId, name: 'Ethan Hunt', email: 'ethan@example.com', role: 'QA Lead', status: 'Active' });
        }
        return dbData.users;
      }
    },
    update_user: {
      query: "UPDATE users SET status = 'Active' WHERE name = 'Charlie Brown';",
      execute: () => {
        dbData.users = dbData.users.map(u => {
          if (u.name.startsWith('Charlie')) {
            return { ...u, status: 'Active' };
          }
          return u;
        });
        return dbData.users;
      }
    },
    delete_user: {
      query: "DELETE FROM users WHERE id = 3;",
      execute: () => {
        dbData.users = dbData.users.filter(u => u.id !== 3);
        return dbData.users;
      }
    }
  };

  const sqlChips = document.querySelectorAll('.sql-chip');
  const sqlCommandInput = document.getElementById('sql-command');
  const sqlExecuteBtn = document.getElementById('sql-execute-btn');
  const sqlOutput = document.getElementById('sql-output');

  const renderTableResult = (data) => {
    if (!data || data.length === 0) {
      return '<span style="color: #ff5555;">(Empty Set)</span>';
    }

    const headers = Object.keys(data[0]);
    let html = '<table class="sql-result-table"><thead><tr>';
    headers.forEach(h => {
      html += `<th>${h.toUpperCase()}</th>`;
    });
    html += '</tr></thead><tbody>';

    data.forEach(row => {
      html += '<tr>';
      headers.forEach(h => {
        html += `<td>${row[h]}</td>`;
      });
      html += '</tr>';
    });
    html += '</tbody></table>';
    return html;
  };

  let activeQueryKey = 'select_all';

  sqlChips.forEach(chip => {
    chip.addEventListener('click', () => {
      sqlChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      
      activeQueryKey = chip.getAttribute('data-query');
      const queryText = sqlQueries[activeQueryKey].query;
      sqlCommandInput.value = queryText;
    });
  });

  if (sqlExecuteBtn) {
    sqlExecuteBtn.addEventListener('click', () => {
      const currentQuery = sqlCommandInput.value.trim();
      
      let found = false;
      for (const key in sqlQueries) {
        if (sqlQueries[key].query.toLowerCase() === currentQuery.toLowerCase() || 
            (key === activeQueryKey && sqlCommandInput.value === sqlQueries[key].query)) {
          const result = sqlQueries[key].execute();
          if (key.startsWith('select')) {
            sqlOutput.innerHTML = renderTableResult(result);
          } else {
            sqlOutput.innerHTML = `<span style="color: #00cc88; font-weight: bold;">Query OK, 1 row affected.</span><br><br>` + renderTableResult(dbData.users);
          }
          found = true;
          break;
        }
      }

      if (!found) {
        if (currentQuery.toLowerCase().startsWith('select')) {
          sqlOutput.innerHTML = renderTableResult(dbData.users);
        } else {
          sqlOutput.innerHTML = '<span style="color: #00cc88;">Query compiled successfully. 1 row affected.</span>';
        }
      }
    });
  }

  // Interactive Mini Quizzes grading script
  const quizzes = document.querySelectorAll('.quiz-container');
  
  quizzes.forEach(quiz => {
    const options = quiz.querySelectorAll('.quiz-option');
    const submitBtn = quiz.querySelector('.quiz-btn');
    const feedback = quiz.querySelector('.quiz-feedback');
    let selectedOption = null;

    options.forEach(opt => {
      opt.addEventListener('click', () => {
        // If already graded, prevent selections
        if (quiz.classList.contains('graded')) return;

        options.forEach(o => o.classList.remove('selected'));
        opt.classList.add('selected');
        selectedOption = opt;
      });
    });

    if (submitBtn) {
      submitBtn.addEventListener('click', () => {
        if (quiz.classList.contains('graded')) {
          // Reset Quiz
          quiz.classList.remove('graded');
          options.forEach(o => {
            o.className = 'quiz-option';
            const badge = o.querySelector('.quiz-option-status');
            if (badge) badge.innerText = '';
          });
          submitBtn.innerText = 'Check Answer';
          feedback.innerText = '';
          selectedOption = null;
          return;
        }

        if (!selectedOption) {
          feedback.innerText = '⚠️ Please select an option first!';
          feedback.style.color = 'var(--warning)';
          return;
        }

        const isCorrect = selectedOption.getAttribute('data-correct') === 'true';
        quiz.classList.add('graded');

        options.forEach(opt => {
          const correctState = opt.getAttribute('data-correct') === 'true';
          const badge = opt.querySelector('.quiz-option-status');
          
          if (correctState) {
            opt.classList.add('correct');
            if (badge) badge.innerText = '✓';
          } else if (opt === selectedOption) {
            opt.classList.add('incorrect');
            opt.classList.add('wiggle');
            if (badge) badge.innerText = '✗';
            
            setTimeout(() => {
              opt.classList.remove('wiggle');
            }, 300);
          }
        });

        if (isCorrect) {
          feedback.innerText = '🎉 Correct! Super job!';
          feedback.style.color = 'var(--success)';
        } else {
          feedback.innerText = '❌ Incorrect. Read the explanation above and try again!';
          feedback.style.color = 'var(--danger)';
        }

        submitBtn.innerText = 'Retry';
      });
    }
  });

  // Global Interactive Search Filter
  const searchInput = document.getElementById('search-input');
  
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const term = e.target.value.toLowerCase().trim();
      
      sections.forEach(section => {
        const text = section.innerText.toLowerCase();
        const navItem = document.querySelector(`.nav-item[data-target="${section.id}"]`);
        
        if (term === '') {
          section.classList.remove('hidden');
          if (navItem) navItem.style.display = '';
          removeHighlights(section);
        } else if (text.includes(term)) {
          section.classList.remove('hidden');
          if (navItem) navItem.style.display = '';
          highlightText(section, term);
        } else {
          section.classList.add('hidden');
          if (navItem) navItem.style.display = 'none';
        }
      });
      
      highlightNav();

      // Dynamic Sidebar Section Titles Hiding
      const sectionTitles = document.querySelectorAll('.nav-section-title');
      sectionTitles.forEach(title => {
        let sibling = title.nextElementSibling;
        let hasVisibleItems = false;
        while (sibling && sibling.classList.contains('nav-item')) {
          if (sibling.style.display !== 'none') {
            hasVisibleItems = true;
          }
          sibling = sibling.nextElementSibling;
        }
        if (hasVisibleItems || term === '') {
          title.style.display = '';
        } else {
          title.style.display = 'none';
        }
      });
    });
  }

  function highlightText(element, term) {
    removeHighlights(element);
    
    const textNodes = [];
    const walk = document.createTreeWalker(element, NodeFilter.SHOW_TEXT, {
      acceptNode: function(node) {
        const parent = node.parentNode;
        if (parent.tagName === 'SCRIPT' || 
            parent.tagName === 'STYLE' || 
            parent.tagName === 'CODE' || 
            parent.tagName === 'PRE' ||
            parent.closest('.lifecycle-visualizer') || 
            parent.closest('.matrix-simulator') ||
            parent.closest('.sql-simulator') ||
            parent.closest('.copy-btn') || 
            parent.closest('.quiz-container') ||
            parent.closest('.analogy-tabs') ||
            parent.closest('.accordion-header')) {
          return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    }, false);
    
    let node;
    while (node = walk.nextNode()) {
      textNodes.push(node);
    }
    
    textNodes.forEach(node => {
      const text = node.nodeValue;
      const index = text.toLowerCase().indexOf(term);
      if (index >= 0) {
        const parent = node.parentNode;
        let tempText = text;
        
        let searchIndex = tempText.toLowerCase().indexOf(term);
        const fragment = document.createDocumentFragment();
        let lastIdx = 0;
        
        while (searchIndex !== -1) {
          fragment.appendChild(document.createTextNode(tempText.substring(lastIdx, searchIndex)));
          const mark = document.createElement('mark');
          mark.appendChild(document.createTextNode(tempText.substring(searchIndex, searchIndex + term.length)));
          fragment.appendChild(mark);
          
          lastIdx = searchIndex + term.length;
          searchIndex = tempText.toLowerCase().indexOf(term, lastIdx);
        }
        
        fragment.appendChild(document.createTextNode(tempText.substring(lastIdx)));
        parent.replaceChild(fragment, node);
      }
    });
  }

  function removeHighlights(element) {
    const marks = element.querySelectorAll('mark');
    marks.forEach(mark => {
      const parent = mark.parentNode;
      parent.replaceChild(document.createTextNode(mark.innerText), mark);
      parent.normalize();
    });
  }

  // Defect Flow Call Simulation Script
  const simStartBtn = document.getElementById('sim-start-btn');
  const simResetBtn = document.getElementById('sim-reset-btn');
  const simLogs = document.getElementById('sim-logs');
  const simStatus = document.getElementById('sim-status');
  const simPacket = document.getElementById('sim-packet');
  
  const nodeTester = document.getElementById('sim-node-tester');
  const nodeJira = document.getElementById('sim-node-jira');
  const nodeDeveloper = document.getElementById('sim-node-developer');
  
  let simRunning = false;
  
  const addSimLog = (text, type = 'text') => {
    const now = new Date();
    const timeStr = now.toTimeString().split(' ')[0];
    const entry = document.createElement('div');
    entry.className = 'defect-sim-log-entry';
    
    let textClass = 'defect-sim-log-text';
    if (type === 'info') textClass = 'defect-sim-log-info';
    if (type === 'err') textClass = 'defect-sim-log-err';
    
    entry.innerHTML = `<span class="defect-sim-log-time">[${timeStr}]</span><span class="${textClass}">${text}</span>`;
    simLogs.appendChild(entry);
    simLogs.scrollTop = simLogs.scrollHeight;
  };
  
  const moveSimPacket = (fromEl, toEl) => {
    const container = document.querySelector('.defect-sim-nodes');
    const containerRect = container.getBoundingClientRect();
    const fromRect = fromEl.getBoundingClientRect();
    const toRect = toEl.getBoundingClientRect();
    
    const fromX = (fromRect.left + fromRect.width / 2) - containerRect.left;
    const toX = (toRect.left + toRect.width / 2) - containerRect.left;
    
    simPacket.style.display = 'block';
    simPacket.style.left = `${fromX}px`;
    
    // trigger reflow
    simPacket.offsetHeight;
    
    simPacket.style.transition = 'left 1s cubic-bezier(0.4, 0, 0.2, 1)';
    simPacket.style.left = `${toX}px`;
  };
  
  const clearSimNodes = () => {
    nodeTester.classList.remove('active');
    nodeJira.classList.remove('active');
    nodeDeveloper.classList.remove('active');
  };
  
  if (simStartBtn) {
    simStartBtn.addEventListener('click', async () => {
      if (simRunning) return;
      simRunning = true;
      simStartBtn.disabled = true;
      simStartBtn.style.opacity = '0.5';
      
      simLogs.innerHTML = '';
      clearSimNodes();
      
      // Step 1: QA Tester finds bug and logs in Jira
      nodeTester.classList.add('active');
      simStatus.innerText = 'Status: Tester finding & logging bug...';
      addSimLog('Tester: Spot a login failure bug on mobile layout.', 'err');
      await sleep(1000);
      
      moveSimPacket(nodeTester, nodeJira);
      addSimLog('Tester: Transmit bug report package BUG-301 to Jira server.');
      await sleep(1000);
      
      clearSimNodes();
      nodeJira.classList.add('active');
      simStatus.innerText = 'Status: Bug logged on Jira Board...';
      addSimLog('Jira: Created BUG-301 ticket. Status set to NEW.', 'info');
      await sleep(1500);
      
      // Step 2: Jira assigns to Developer
      moveSimPacket(nodeJira, nodeDeveloper);
      addSimLog('Jira: Route BUG-301 details to Developer workspace.');
      await sleep(1000);
      
      clearSimNodes();
      nodeDeveloper.classList.add('active');
      simStatus.innerText = 'Status: Bug assigned to Developer John...';
      addSimLog('Jira: Bug assigned to John. Status set to ASSIGNED.', 'info');
      await sleep(1000);
      addSimLog('Dev: John starts analyzing source code. Status set to OPEN.', 'info');
      await sleep(2000);
      
      // Developer fixes the bug
      simStatus.innerText = 'Status: Developer fixing source code...';
      addSimLog('Dev: Fixed typo inside authentication class auth.js.');
      addSimLog('Dev: Code change pushed to verification channel. Status set to FIXED.', 'info');
      await sleep(1500);
      
      // Step 3: Fix deployed back to Jira
      moveSimPacket(nodeDeveloper, nodeJira);
      addSimLog('Dev: Send resolution payload to Jira.');
      await sleep(1000);
      
      clearSimNodes();
      nodeJira.classList.add('active');
      simStatus.innerText = 'Status: Deploying bug fix patch...';
      addSimLog('Jira: Bug status set to RETEST. Ready for QA test run.', 'info');
      await sleep(1500);
      
      // Step 4: QA Retesting
      moveSimPacket(nodeJira, nodeTester);
      addSimLog('Jira: Notify Tester that a clean build is deployed.');
      await sleep(1000);
      
      clearSimNodes();
      nodeTester.classList.add('active');
      simStatus.innerText = 'Status: Tester verification in progress...';
      addSimLog('Tester: Retesting valid login flows...');
      await sleep(1500);
      addSimLog('Tester: Verification successful! login runs correctly.', 'info');
      addSimLog('Tester: Set ticket status to VERIFIED.', 'info');
      await sleep(1000);
      
      // Step 5: Close bug
      moveSimPacket(nodeTester, nodeJira);
      addSimLog('Tester: Submit validation signature to archive bug.');
      await sleep(1000);
      
      clearSimNodes();
      nodeJira.classList.add('active');
      simStatus.innerText = 'Status: Bug closed successfully!';
      addSimLog('Jira: Ticket archive completed. Status set to CLOSED.', 'info');
      
      simPacket.style.display = 'none';
      simRunning = false;
      simStartBtn.disabled = false;
      simStartBtn.style.opacity = '1';
    });
  }
  
  if (simResetBtn) {
    simResetBtn.addEventListener('click', () => {
      simLogs.innerHTML = '<div style="color: #64748b;">Waiting for simulation start...</div>';
      simStatus.innerText = 'Status: Ready to start simulation...';
      clearSimNodes();
      simPacket.style.display = 'none';
      simRunning = false;
      simStartBtn.disabled = false;
      simStartBtn.style.opacity = '1';
    });
  }
  
  // Helper sleep function
  function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
});
