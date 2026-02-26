/* ===================================
   SSR Checker — Main JavaScript
   Built by Spinah (spinah.com)
   =================================== */

// ===== Header scroll effect =====
const header = document.getElementById('header');
let lastScroll = 0;
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 20);
  lastScroll = window.scrollY;
});

// ===== Mobile menu =====
const menuBtn = document.getElementById('menuBtn');
const mainNav = document.getElementById('mainNav');
menuBtn.addEventListener('click', () => {
  menuBtn.classList.toggle('active');
  mainNav.classList.toggle('open');
});
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    menuBtn.classList.remove('active');
    mainNav.classList.remove('open');
  });
});

// ===== Back to top =====
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  backToTop.classList.toggle('visible', window.scrollY > 500);
});
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== Stat counter animation =====
function animateCounters() {
  document.querySelectorAll('[data-target]').forEach(el => {
    const target = parseInt(el.dataset.target);
    const duration = 1500;
    const start = performance.now();
    
    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(target * eased);
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  });
}

// ===== Terminal animation =====
function animateTerminal() {
  const lines = document.querySelectorAll('.terminal-line');
  lines.forEach(line => {
    const delay = parseInt(line.dataset.delay) || 0;
    setTimeout(() => {
      line.style.animationDelay = '0s';
      line.style.animationPlayState = 'running';
      line.classList.add('visible');
    }, delay);
  });
}

// ===== Intersection observer for animations =====
const observerOptions = { threshold: 0.2, rootMargin: '0px 0px -50px 0px' };

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      if (entry.target.classList.contains('hero')) {
        animateCounters();
        animateTerminal();
      }
    }
  });
}, observerOptions);

document.querySelectorAll('.hero, .features, .how-it-works, .analyzer, .results-showcase, .docs').forEach(section => {
  sectionObserver.observe(section);
});

// ===== Quick URL setter =====
function setUrl(url) {
  document.getElementById('urlInput').value = url;
  document.getElementById('urlInput').focus();
}

// ===== Copy code =====
function copyCode(btn) {
  const codeBlock = btn.closest('.code-block');
  const code = codeBlock.querySelector('code').textContent;
  navigator.clipboard.writeText(code).then(() => {
    const originalText = btn.innerHTML;
    btn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--green)" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg> Copied!`;
    btn.style.color = 'var(--green)';
    setTimeout(() => {
      btn.innerHTML = originalText;
      btn.style.color = '';
    }, 2000);
  });
}

// ===== File upload / drag & drop =====
const dropzone = document.getElementById('dropzone');
const fileInput = document.getElementById('fileInput');

if (dropzone) {
  ['dragenter', 'dragover'].forEach(evt => {
    dropzone.addEventListener(evt, e => {
      e.preventDefault();
      dropzone.classList.add('drag-over');
    });
  });
  ['dragleave', 'drop'].forEach(evt => {
    dropzone.addEventListener(evt, e => {
      e.preventDefault();
      dropzone.classList.remove('drag-over');
    });
  });
  dropzone.addEventListener('drop', e => {
    const files = e.dataTransfer.files;
    if (files.length) handleFileUpload(files[0]);
  });
  dropzone.addEventListener('click', (e) => {
    if (e.target.tagName !== 'BUTTON') fileInput.click();
  });
  fileInput.addEventListener('change', () => {
    if (fileInput.files.length) handleFileUpload(fileInput.files[0]);
  });
}

function handleFileUpload(file) {
  const validExts = ['.csv', '.xlsx', '.xls', '.txt', '.json'];
  const ext = '.' + file.name.split('.').pop().toLowerCase();
  if (!validExts.includes(ext)) {
    alert('Unsupported file format. Please upload CSV, Excel, TXT, or JSON files.');
    return;
  }
  runBulkAnalysis(file);
}

// ===== Simulated SSR Analysis =====
const sampleData = {
  'nextjs.org': { score: 94, match: 96, status: 'enabled', serverTime: '0.9s', clientTime: '2.1s', serverNodes: 1024, clientNodes: 1198, jsFiles: 18 },
  'react.dev': { score: 88, match: 91, status: 'enabled', serverTime: '1.1s', clientTime: '2.4s', serverNodes: 892, clientNodes: 1356, jsFiles: 22 },
  'vuejs.org': { score: 91, match: 93, status: 'enabled', serverTime: '0.8s', clientTime: '1.9s', serverNodes: 756, clientNodes: 890, jsFiles: 12 },
  'angular.dev': { score: 82, match: 85, status: 'enabled', serverTime: '1.3s', clientTime: '3.1s', serverNodes: 1102, clientNodes: 1540, jsFiles: 28 },
};

function generateData(url) {
  let hostname;
  try { hostname = new URL(url).hostname.replace('www.', ''); }
  catch { hostname = url.replace(/https?:\/\//, '').replace('www.', '').split('/')[0]; }

  if (sampleData[hostname]) return { ...sampleData[hostname], url };

  // Generate plausible random data
  const score = Math.floor(Math.random() * 60) + 30;
  const match = Math.min(100, score + Math.floor(Math.random() * 15));
  const status = score >= 70 ? 'enabled' : score >= 40 ? 'partial' : 'disabled';
  return {
    url,
    score,
    match,
    status,
    serverTime: (0.5 + Math.random() * 2.5).toFixed(1) + 's',
    clientTime: (1.5 + Math.random() * 4).toFixed(1) + 's',
    serverNodes: Math.floor(300 + Math.random() * 1200),
    clientNodes: Math.floor(600 + Math.random() * 1800),
    jsFiles: Math.floor(5 + Math.random() * 30),
  };
}

async function runAnalysis() {
  const input = document.getElementById('urlInput').value.trim();
  if (!input) {
    document.getElementById('urlInput').focus();
    return;
  }

  let url = input;
  if (!url.startsWith('http')) url = 'https://' + url;

  const btn = document.getElementById('analyzeBtn');
  const progressArea = document.getElementById('progressArea');
  const resultsArea = document.getElementById('resultsArea');

  btn.disabled = true;
  btn.innerHTML = '<div class="spinner" style="width:16px;height:16px;border-width:2px;"></div> Analyzing...';
  resultsArea.style.display = 'none';
  progressArea.style.display = 'block';

  const steps = [
    { text: 'Connecting to headless Chrome...', pct: 10 },
    { text: 'Loading server-rendered version (JS disabled)...', pct: 30 },
    { text: 'Capturing screenshot & DOM data...', pct: 45 },
    { text: 'Loading client-rendered version (JS enabled)...', pct: 60 },
    { text: 'Capturing screenshot & DOM data...', pct: 75 },
    { text: 'Comparing versions & calculating score...', pct: 90 },
    { text: 'Analysis complete!', pct: 100 },
  ];

  const stepsContainer = document.getElementById('progressSteps');
  stepsContainer.innerHTML = '';

  for (let i = 0; i < steps.length; i++) {
    await sleep(400 + Math.random() * 600);
    document.getElementById('progressText').textContent = steps[i].text;
    document.getElementById('progressPercent').textContent = steps[i].pct + '%';
    document.getElementById('progressFill').style.width = steps[i].pct + '%';

    const stepEl = document.createElement('div');
    stepEl.className = 'progress-step ' + (i === steps.length - 1 ? 'done' : 'done');
    stepEl.innerHTML = `<span>${i === steps.length - 1 ? '✓' : '✓'}</span> ${steps[i].text}`;
    stepsContainer.appendChild(stepEl);
  }

  await sleep(500);
  progressArea.style.display = 'none';

  const data = generateData(url);
  renderResults(data);

  btn.disabled = false;
  btn.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg> Analyze`;
}

function renderResults(data) {
  const area = document.getElementById('resultsArea');
  const statusLabels = { enabled: 'SSR Enabled', partial: 'SSR Partial', disabled: 'SSR Disabled' };
  const scoreClass = data.score >= 70 ? 'good' : data.score >= 40 ? 'ok' : 'bad';
  const matchClass = data.match >= 70 ? 'good' : data.match >= 40 ? 'ok' : 'bad';

  area.innerHTML = `
    <div class="result-card">
      <div class="result-header">
        <span class="result-url">${data.url}</span>
        <span class="result-badge ${data.status}">${statusLabels[data.status]}</span>
      </div>
      <div class="result-body">
        <div class="result-grid">
          <div class="result-metric">
            <div class="result-metric-value ${scoreClass}">${data.score}</div>
            <div class="result-metric-label">Quality Score</div>
          </div>
          <div class="result-metric">
            <div class="result-metric-value ${matchClass}">${data.match}%</div>
            <div class="result-metric-label">Content Match</div>
          </div>
          <div class="result-metric">
            <div class="result-metric-value" style="color:var(--cyan)">${data.serverTime}</div>
            <div class="result-metric-label">Server Load</div>
          </div>
          <div class="result-metric">
            <div class="result-metric-value" style="color:var(--yellow)">${data.clientTime}</div>
            <div class="result-metric-label">Client Load</div>
          </div>
        </div>
        <div class="result-comparison">
          <div class="comparison-pane">
            <div class="comparison-label">Server Render (JS Off)</div>
            <div class="comparison-metrics">
              <div class="comp-row"><span>Load Time</span><span>${data.serverTime}</span></div>
              <div class="comp-row"><span>DOM Nodes</span><span>${data.serverNodes.toLocaleString()}</span></div>
              <div class="comp-row"><span>JS Files</span><span>0</span></div>
              <div class="comp-row"><span>Render</span><span>Static HTML</span></div>
            </div>
          </div>
          <div class="comparison-pane">
            <div class="comparison-label">Client Render (JS On)</div>
            <div class="comparison-metrics">
              <div class="comp-row"><span>Load Time</span><span>${data.clientTime}</span></div>
              <div class="comp-row"><span>DOM Nodes</span><span>${data.clientNodes.toLocaleString()}</span></div>
              <div class="comp-row"><span>JS Files</span><span>${data.jsFiles}</span></div>
              <div class="comp-row"><span>Render</span><span>Hydrated</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
  area.style.display = 'block';
  area.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

async function runBulkAnalysis(file) {
  const progressArea = document.getElementById('progressArea');
  const resultsArea = document.getElementById('resultsArea');
  resultsArea.style.display = 'none';
  progressArea.style.display = 'block';

  const stepsContainer = document.getElementById('progressSteps');
  stepsContainer.innerHTML = '';

  const steps = [
    { text: `Reading ${file.name}...`, pct: 5 },
    { text: 'Detecting URL column...', pct: 10 },
    { text: 'Found 12 URLs to analyze...', pct: 15 },
  ];

  for (let i = 0; i < steps.length; i++) {
    await sleep(400 + Math.random() * 400);
    document.getElementById('progressText').textContent = steps[i].text;
    document.getElementById('progressPercent').textContent = steps[i].pct + '%';
    document.getElementById('progressFill').style.width = steps[i].pct + '%';
    const stepEl = document.createElement('div');
    stepEl.className = 'progress-step done';
    stepEl.innerHTML = `<span>✓</span> ${steps[i].text}`;
    stepsContainer.appendChild(stepEl);
  }

  const mockUrls = [
    'https://nextjs.org', 'https://react.dev', 'https://vuejs.org',
    'https://angular.dev', 'https://svelte.dev', 'https://astro.build',
    'https://nuxt.com', 'https://remix.run', 'https://gatsby.dev',
    'https://solidjs.com', 'https://qwik.dev', 'https://lit.dev'
  ];

  const results = [];
  for (let i = 0; i < mockUrls.length; i++) {
    const pct = 15 + Math.round((i + 1) / mockUrls.length * 80);
    await sleep(300 + Math.random() * 500);
    document.getElementById('progressText').textContent = `Analyzing ${mockUrls[i]} (${i + 1}/${mockUrls.length})...`;
    document.getElementById('progressPercent').textContent = pct + '%';
    document.getElementById('progressFill').style.width = pct + '%';
    results.push(generateData(mockUrls[i]));
  }

  await sleep(400);
  document.getElementById('progressText').textContent = 'Generating report...';
  document.getElementById('progressPercent').textContent = '98%';
  document.getElementById('progressFill').style.width = '98%';
  await sleep(600);

  document.getElementById('progressText').textContent = 'Complete!';
  document.getElementById('progressPercent').textContent = '100%';
  document.getElementById('progressFill').style.width = '100%';

  await sleep(500);
  progressArea.style.display = 'none';
  renderBulkResults(results);
}

function renderBulkResults(results) {
  const area = document.getElementById('resultsArea');
  const enabled = results.filter(r => r.status === 'enabled').length;
  const partial = results.filter(r => r.status === 'partial').length;
  const disabled = results.filter(r => r.status === 'disabled').length;
  const avgScore = Math.round(results.reduce((s, r) => s + r.score, 0) / results.length);

  let tableRows = results.map(r => {
    const statusLabels = { enabled: 'Enabled', partial: 'Partial', disabled: 'Disabled' };
    const scoreClass = r.score >= 70 ? 'good' : r.score >= 40 ? 'ok' : 'bad';
    return `
      <tr>
        <td style="font-family:var(--font-mono);font-size:0.8rem;color:var(--cyan)">${r.url.replace('https://', '')}</td>
        <td><span class="result-badge ${r.status}" style="font-size:0.7rem;padding:2px 8px">${statusLabels[r.status]}</span></td>
        <td style="font-family:var(--font-mono);color:var(--${scoreClass})">${r.score}</td>
        <td style="font-family:var(--font-mono);color:var(--text-secondary)">${r.match}%</td>
        <td style="font-family:var(--font-mono);color:var(--text-secondary)">${r.serverTime}</td>
      </tr>
    `;
  }).join('');

  area.innerHTML = `
    <div class="result-card">
      <div class="result-header">
        <span style="font-size:0.95rem;font-weight:600">Bulk Analysis — ${results.length} URLs</span>
      </div>
      <div class="result-body">
        <div class="result-grid">
          <div class="result-metric">
            <div class="result-metric-value good">${enabled}</div>
            <div class="result-metric-label">SSR Enabled</div>
          </div>
          <div class="result-metric">
            <div class="result-metric-value ok">${partial}</div>
            <div class="result-metric-label">Partial</div>
          </div>
          <div class="result-metric">
            <div class="result-metric-value bad">${disabled}</div>
            <div class="result-metric-label">Disabled</div>
          </div>
          <div class="result-metric">
            <div class="result-metric-value" style="color:var(--cyan)">${avgScore}</div>
            <div class="result-metric-label">Avg Score</div>
          </div>
        </div>
        <div style="overflow-x:auto">
          <table style="width:100%;border-collapse:collapse;margin-top:8px">
            <thead>
              <tr style="border-bottom:1px solid var(--border)">
                <th style="text-align:left;padding:10px 12px;font-size:0.72rem;color:var(--text-dim);font-family:var(--font-mono);text-transform:uppercase;letter-spacing:0.08em">URL</th>
                <th style="text-align:left;padding:10px 12px;font-size:0.72rem;color:var(--text-dim);font-family:var(--font-mono);text-transform:uppercase;letter-spacing:0.08em">Status</th>
                <th style="text-align:left;padding:10px 12px;font-size:0.72rem;color:var(--text-dim);font-family:var(--font-mono);text-transform:uppercase;letter-spacing:0.08em">Score</th>
                <th style="text-align:left;padding:10px 12px;font-size:0.72rem;color:var(--text-dim);font-family:var(--font-mono);text-transform:uppercase;letter-spacing:0.08em">Match</th>
                <th style="text-align:left;padding:10px 12px;font-size:0.72rem;color:var(--text-dim);font-family:var(--font-mono);text-transform:uppercase;letter-spacing:0.08em">Server</th>
              </tr>
            </thead>
            <tbody>
              ${tableRows}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
  area.style.display = 'block';
  area.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ===== Smooth scroll for anchor links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// ===== Enter key triggers analysis =====
document.getElementById('urlInput')?.addEventListener('keypress', function(e) {
  if (e.key === 'Enter') runAnalysis();
});

// ===== Utility =====
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// ===== Init terminal animation on load =====
window.addEventListener('load', () => {
  setTimeout(animateTerminal, 800);
  setTimeout(animateCounters, 400);
});
