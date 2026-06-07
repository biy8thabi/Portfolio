const themeToggle = document.getElementById('themeToggle');
  const html = document.documentElement;
 
  themeToggle.addEventListener('click', () => {
    const isDark = html.getAttribute('data-theme') === 'dark';
    html.setAttribute('data-theme', isDark ? 'light' : 'dark');
    themeToggle.textContent = isDark ? '🌙' : '☀️';
  });
 
  const botWrap = document.getElementById('botWrap');
  const bot3d = document.getElementById('bot3d');
  const botBody = document.getElementById('botBody');
  let dragging = false, startX = 0, startY = 0, rotX = -8, rotY = 20;
 
  botWrap.addEventListener('mousedown', e => { dragging = true; startX = e.clientX; startY = e.clientY; });
  botWrap.addEventListener('touchstart', e => { dragging = true; startX = e.touches[0].clientX; startY = e.touches[0].clientY; }, {passive:true});
 
  const stopDrag = () => { dragging = false; };
  document.addEventListener('mouseup', stopDrag);
  document.addEventListener('touchend', stopDrag);
 
  document.addEventListener('mousemove', e => {
    if (!dragging) return;
    rotY += (e.clientX - startX) * 0.5;
    rotX -= (e.clientY - startY) * 0.5;
    rotX = Math.max(-35, Math.min(35, rotX));
    startX = e.clientX; startY = e.clientY;
    bot3d.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;
  });
 
  document.addEventListener('touchmove', e => {
    if (!dragging) return;
    rotY += (e.touches[0].clientX - startX) * 0.5;
    rotX -= (e.touches[0].clientY - startY) * 0.5;
    rotX = Math.max(-35, Math.min(35, rotX));
    startX = e.touches[0].clientX; startY = e.touches[0].clientY;
    bot3d.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;
  }, {passive:true});
 
  setInterval(() => {
    if (!dragging) {
      rotY += 0.3;
      bot3d.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;
    }
  }, 30);
 
  const eyeL = document.getElementById('eyeL');
  const eyeR = document.getElementById('eyeR');
  botWrap.addEventListener('mousemove', e => {
    const rect = botWrap.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / rect.width * 3;
    const dy = (e.clientY - cy) / rect.height * 3;
    eyeL.style.transform = `translate(${dx}px, ${dy}px)`;
    eyeR.style.transform = `translate(${dx}px, ${dy}px)`;
  });
 
  const replies = {
    default: ["I'm not sure about that — try asking about skills, projects, or contact info!", "Hmm, I don't have info on that. Try 'what skills do you have?' or 'are you available?'"],
    skills: ["Strong in Python, Django, JavaScript, HTML5 & CSS3. Also solid with SQL, Linux, networking, and cloud basics on AWS/Azure.", "Tech stack includes Python, JS/React, SQL databases, Docker, REST APIs, and Git. Always learning new things!"],
    projects: ["Lots of cool projects! From web apps to database systems. Check out the Projects section above for the full gallery.", "Built 12+ projects covering full-stack web apps, automation scripts, and cloud deployments. Ask me about a specific one!"],
    contact: ["You can reach Thabisa via the email link in the footer, or connect on LinkedIn!", "Drop a message through the contact form or LinkedIn — always open to interesting opportunities."],
    available: ["Yes! Currently looking for internships and freelance projects. Open to remote or hybrid roles.", "Available for internships, part-time work, and freelance projects. Let's build something together!"],
    hello: ["Hey there! Great to meet you. What would you like to know?", "Hi! I'm Bug, Thabisa's assistant. Ask me about skills, projects, or how to get in touch!"],
    study: ["3rd-year IT student with a focus on software development and cloud computing.", "Studying IT with an emphasis on full-stack development, networking, and cloud infrastructure."],
  };
 
  function getReply(msg) {
    const m = msg.toLowerCase();
    if (/\b(hi|hey|hello|howdy)\b/.test(m)) return replies.hello;
    if (/skill|tech|language|stack|know|code/.test(m)) return replies.skills;
    if (/project|built|work|portfolio|app/.test(m)) return replies.projects;
    if (/contact|reach|email|hire|linkedin/.test(m)) return replies.contact;
    if (/available|hire|internship|freelance|open/.test(m)) return replies.available;
    if (/study|student|university|degree|year/.test(m)) return replies.study;
    return replies.default;
  }
 
  const messages = document.getElementById('chatMessages');
  const input = document.getElementById('chatInput');
  const sendBtn = document.getElementById('chatSend');
 
  function addMsg(text, type) {
    const d = document.createElement('div');
    d.className = `msg ${type}`;
    d.textContent = text;
    messages.appendChild(d);
    messages.scrollTop = messages.scrollHeight;
  }
 
  function showTyping() {
    const d = document.createElement('div');
    d.className = 'typing-indicator';
    d.id = 'typing';
    d.innerHTML = '<div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div>';
    messages.appendChild(d);
    messages.scrollTop = messages.scrollHeight;
    return d;
  }
 
  function sendMessage() {
    const text = input.value.trim();
    if (!text) return;
    addMsg(text, 'user');
    input.value = '';
    const pool = getReply(text);
    const reply = pool[Math.floor(Math.random() * pool.length)];
    botBody.classList.add('talking');
    const typing = showTyping();
    setTimeout(() => {
      typing.remove();
      botBody.classList.remove('talking');
      addMsg(reply, 'bot');
    }, 1000 + Math.random() * 600);
  }
 
  sendBtn.addEventListener('click', sendMessage);
  input.addEventListener('keydown', e => { if (e.key === 'Enter') sendMessage(); });

  //Projects

  const projects = [
  {
    id:0, icon:'🛒', year:'2024', title:'E-Commerce Dashboard', status:'live',
    vis:'vis-indigo',
    desc:'A full-stack storefront with real-time inventory management, order tracking pipeline, and a rich analytics dashboard. Built as a semester project — handles product CRUD, cart logic, and generates monthly sales reports.',
    tags:['React','Django','PostgreSQL','REST API','Chart.js'],
  },
  {
    id:1, icon:'☁️', year:'2025', title:'Cloud File Storage App', status:'wip',
    vis:'vis-blue',
    desc:'Dropbox-style file storage system deployed on AWS. Files are stored in S3 buckets, Lambda handles thumbnail generation and virus scanning, and a React frontend manages uploads with drag-and-drop and shareable links.',
    tags:['AWS S3','Lambda','React','Node.js'],
  },
  {
    id:2, icon:'📊', year:'2024', title:'Student Grade Analyser', status:'live',
    vis:'vis-teal',
    desc:'A Python CLI tool that ingests CSV grade exports from a Learning Management System, then generates visual reports — histograms, pass/fail breakdowns, and trend lines — exportable as PDF.',
    tags:['Python','Pandas','Matplotlib','ReportLab'],
  },
  {
    id:3, icon:'🔌', year:'2023', title:'LAN Monitor', status:'live',
    vis:'vis-amber',
    desc:'A lightweight Python script that scans a local network, identifies all connected devices via ARP, logs them to a SQLite database, and alerts via desktop notification when a new unknown device connects.',
    tags:['Python','Scapy','SQLite','Networking'],
  },
  {
    id:4, icon:'🔐', year:'2025', title:'Password Vault CLI', status:'concept',
    vis:'vis-rose',
    desc:'A terminal-based encrypted password manager. All credentials are encrypted with AES-256 before being stored in a local SQLite database. Includes master password authentication, clipboard copying, and password strength checking.',
    tags:['Python','Cryptography','SQLite','CLI'],
  },
  {
    id:5, icon:'📝', year:'2023', title:'Study Planner App', status:'live',
    vis:'vis-purple',
    desc:'A web app built for students to organise their study schedule. Drag-and-drop timetable builder, Pomodoro timer integration, task completion tracking, and Firebase-backed sync across devices.',
    tags:['Vue.js','Firebase','Vuex','CSS Grid'],
  },
  {
    id:6, icon:'🤖', year:'2025', title:'ML Price Predictor', status:'wip',
    vis:'vis-green',
    desc:'Scraped ~8,000 listings from an online marketplace, cleaned the dataset, and trained a gradient boosting regression model to predict used laptop prices from specs. Achieved ~88% R² on test data.',
    tags:['Python','Scikit-learn','BeautifulSoup','Pandas'],
  },
  {
    id:7, icon:'🕵️', year:'2025', title:'Port Scanner', status:'concept',
    vis:'vis-cyan',
    desc:'A multi-threaded port scanner written in Python that identifies open ports on a target host, detects service banners, and outputs a clean HTML report. Built to learn about socket programming and network security concepts.',
    tags:['Python','Sockets','Threading','Networking','Security'],
  },
];
 
const statusMap = { live:'status-live', wip:'status-wip', concept:'status-concept' };
const statusLabel = { live:'Live', wip:'WIP', concept:'Concept' };
 
const overlay = document.getElementById('modalOverlay');
const modalClose = document.getElementById('modalClose');
 
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('click', () => {
    const p = projects[+card.dataset.id];
    document.getElementById('modalVisual').className = 'modal-visual ' + p.vis;
    document.getElementById('modalIcon').textContent = p.icon;
    document.getElementById('modalYear').textContent = p.year;
    const ms = document.getElementById('modalStatus');
    ms.className = 'card-status ' + statusMap[p.status];
    ms.textContent = statusLabel[p.status];
    document.getElementById('modalTitle').textContent = p.title;
    document.getElementById('modalDesc').textContent = p.desc;
    const tagsEl = document.getElementById('modalTags');
    tagsEl.innerHTML = p.tags.map(t => `<span class="modal-tag">${t}</span>`).join('');
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
});
 
function closeModal() {
  overlay.classList.remove('open');
  document.body.style.overflow = '';
}
 
modalClose.addEventListener('click', closeModal);
overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
 
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    document.querySelectorAll('.project-card').forEach(card => {
      const tags = card.dataset.tags.split(',');
      card.classList.toggle('hidden', filter !== 'all' && !tags.includes(filter));
    });
  });
});

